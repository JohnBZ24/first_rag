import { useState } from "react";
import { sendMessage } from "../lib/chat_Message";
import { searchDocs } from "../lib/search_docs";

export type msgBoxProp = {
  message: string;
  sender: string;
};

function MessageBox({ message, sender }: msgBoxProp) {
  return (
    <div>
      <strong>{sender}</strong>
      <p>{message}</p>
    </div>
  );
}

export function ChatBot() {
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<msgBoxProp[]>([]);

  return (
    <div>
      {messages.map((msg, i) => (
        <MessageBox key={i} message={msg.message} sender={msg.sender} />
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write a message..."
      />
      <button
        onClick={async () => {
          const updated_messages = [
            ...messages,
            { message: input, sender: "user" },
          ];
          setMessages(updated_messages);
          setInput("");

          const context = await searchDocs({ data: input });

          const response = await sendMessage({
            data: { messages: updated_messages, context },
          });
          setMessages([
            ...updated_messages,
            { message: response, sender: "assistant" },
          ]);
        }}
      >
        send
      </button>
    </div>
  );
}
