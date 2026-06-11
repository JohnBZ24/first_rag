import { pgTable, varchar, vector, integer } from "drizzle-orm/pg-core";

export const shroomsTable = pgTable("RAG_AI", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  content: varchar({ length: 400 }),
  embedding: vector("embedding", { dimensions: 512 }),
});
