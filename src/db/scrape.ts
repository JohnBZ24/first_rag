import "dotenv/config";
import { db } from "./index";
import { shroomsTable } from "./schema";
import { getEmbeddings } from "../lib/voyage";
import { readFileSync, readdirSync } from "fs";
import { join } from "path";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const CHUNK_SIZE = 500;
const CHUNK_OVERLAP = 100;
const DOCS_PATH =
  "src/db/docs/Annotated Terms of Service of 100 Online Platforms/Clear ToS";

async function extractText(buffer: Buffer): Promise<string> {
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) })
    .promise;
  let text = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items
      .map((item: any) => ("str" in item ? item.str : ""))
      .join(" ");
  }
  return text;
}

function chunkText(text: string): string[] {
  const cleaned = text
    .replace(/\0/g, "")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\x80-\xFF]/g, " ");
  const chunks: string[] = [];
  let start = 0;

  while (start < cleaned.length) {
    const end = start + CHUNK_SIZE;
    chunks.push(cleaned.slice(start, end));
    start += CHUNK_SIZE - CHUNK_OVERLAP;
  }

  return chunks.filter((c) => c.trim().length > 50);
}

const files = readdirSync(DOCS_PATH).filter((f) => f.endsWith(".pdf"));
console.log(`Found ${files.length} PDFs`);

for (const file of files) {
  console.log(`Processing ${file}...`);
  const buffer = readFileSync(join(DOCS_PATH, file));
  const text = await extractText(buffer);
  const chunks = chunkText(text);
  console.log(`  ${chunks.length} chunks`);

  const embeddings = await getEmbeddings(chunks);
  const rows = chunks.map((content, i) => ({
    content,
    embedding: embeddings[i],
  }));

  await db.insert(shroomsTable).values(rows);
  console.log(`  Inserted!`);
}

console.log("All done!");
