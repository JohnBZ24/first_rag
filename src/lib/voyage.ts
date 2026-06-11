export async function getEmbeddings(input: string[]): Promise<number[][]> {
  const response = await fetch("https://api.voyageai.com/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.VOYAGE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model: "voyage-3-lite", input }),
  });
  const json = await response.json();
  if (!json.data) throw new Error(json.detail || "Embedding failed");
  return json.data.map((item: { embedding: number[] }) => item.embedding);
}
