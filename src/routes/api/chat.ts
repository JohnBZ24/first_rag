import { createFileRoute } from "@tanstack/react-router";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { streamText } from "ai";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages, context } = await request.json();

        const openRouter = createOpenRouter({
          apiKey: process.env.OPENROUTER_API_KEY,
        });

        const result = streamText({
          model: openRouter(process.env.AI_MODEL as string),
          system: `Use this context to answer the user:\n\n${context}`,
          messages,
        });

        return result.toTextStreamResponse();
      },
    },
  },
});
