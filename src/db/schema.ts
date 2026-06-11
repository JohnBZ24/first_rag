import { pgTable, varchar, vector, integer, text } from "drizzle-orm/pg-core";

export const shroomsTable = pgTable("RAG_AI", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  content: text("content"),
  embedding: vector("embedding", { dimensions: 512 }),
});
