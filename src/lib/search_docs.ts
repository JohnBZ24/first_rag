import { createServerFn } from "@tanstack/react-start";
import { db } from "../db/index";
import { shroomsTable } from "../db/schema";
import { getEmbeddings } from "./voyage";
import { sql } from "drizzle-orm";

export const searchDocs = createServerFn()
  .validator((data: string) => data)
  .handler(async ({ data }) => {
    const [embedding] = await getEmbeddings([data]);
    const embeddingJson = JSON.stringify(embedding);

    const results = await db
      .select({ content: shroomsTable.content })
      .from(shroomsTable)
      .orderBy(sql`embedding <=> ${embeddingJson}::vector`)
      .limit(3);

    const context = results
      .map((r) => r.content)
      .filter(Boolean)
      .join("\n\n");
    console.log("[RAG context]", context);
    return context;
  });
