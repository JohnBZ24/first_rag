import { createServerFn } from "@tanstack/react-start";
import type { msgBoxProp } from "../components/chatbot";

type SendMessageInput = {
  messages: msgBoxProp[];
  context: string;
};

export const sendMessage = createServerFn()
  .validator((data: SendMessageInput) => data)
  .handler(async ({ data }) => {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.AI_MODEL,
          messages: [
            {
              role: "system",
              content: `Use this context to answer the user:\n\n${data.context}`,
            },
            ...data.messages.map((msg) => ({
              role: msg.sender === "user" ? "user" : "assistant",
              content: msg.message,
            })),
          ],
        }),
      },
    );

    const json = await response.json();
    return json.choices[0].message.content;
  });
