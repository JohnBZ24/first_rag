import { db } from ".";
import { shroomsTable } from "./schema";
import { getEmbeddings } from "../lib/voyage";

const docs = [
  "Psilocybin mushrooms contain psilocybin and psilocin, which interact with serotonin receptors in the brain causing hallucinations.",
  "The Amanita muscaria, also known as the fly agaric, is the iconic red and white spotted mushroom. It contains muscimol which causes psychoactive effects.",
  "Microdosing involves taking sub-perceptual amounts of psilocybin, typically 0.1g to 0.3g, reported to improve focus and creativity without full hallucinations.",
  "The come-up of a psilocybin trip typically begins 20-60 minutes after ingestion and peaks around 2-3 hours in.",
  "Set and setting refers to the mindset and environment of the user, widely considered the most important factors in determining a trip experience.",
  "Psilocybe cubensis is the most commonly cultivated psychedelic mushroom species due to its resilience and ease of growth.",
  "The mycelium is the underground network of fungal threads. Paul Stamets calls it the 'Wood Wide Web' as trees communicate through it.",
  "Lions mane mushroom is known for its neuroprotective properties and potential to stimulate nerve growth factor (NGF) in the brain.",
  "Psilocybin is being researched by Johns Hopkins and Imperial College London for treating depression, PTSD, and addiction.",
  "A bad trip is typically caused by anxiety, wrong environment, or too high a dose. Grounding techniques like breathing help manage it.",
];

const embeddings = await getEmbeddings(docs);
const rows = docs.map((content, i) => ({ content, embedding: embeddings[i] }));
await db.insert(shroomsTable).values(rows);
console.log("seeded!");
