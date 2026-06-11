import { useState } from "react";
import { searchDocs } from "../lib/search_docs";

type Message = {
  role: "user" | "assistant";
  content: string;
};

function MessageBox({ role, content }: Message) {
  return (
    <div>
      <strong>{role}</strong>
      <p>{content}</p>
    </div>
  );
}

export function ChatBot() {
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);

  return (
    <div>
      {messages.map((msg, i) => (
        <MessageBox key={i} role={msg.role} content={msg.content} />
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write a message..."
      />
      <button
        type="button"
        onClick={async () => {
          const updated_messages: Message[] = [
            ...messages,
            { role: "user", content: input },
          ];
          setMessages(updated_messages);
          setInput("");

          const context = await searchDocs({ data: input });

          const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: updated_messages, context }),
          });

          if (!response.body) return;
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let assistantMessage = "";

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            assistantMessage += decoder.decode(value);
            setMessages([
              ...updated_messages,
              { role: "assistant", content: assistantMessage },
            ]);
          }
        }}
      >
        send
      </button>
    </div>
  );
}
