import { createServerFn } from "@tanstack/react-start";
export const voyageEmbedding = createServerFn()
  .validator((data: string[]) => data)
  .handler(async ({ data }) => {
    const response = await fetch("https://api.voyageai.com/v1/embeddings", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.VOYAGE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "voyage-3-lite",
        input: data,
      }),
    });
    const json = await response.json();

    if (!json.data) {
      console.error("Voyage error:", json);
      throw new Error(json.detail || "Embedding failed");
    }

    const embeddings = json.data.map(
      (item: { embedding: number[] }) => item.embedding,
    );
    console.log(embeddings);
    return embeddings;
  });
