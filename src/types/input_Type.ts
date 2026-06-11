export type SerializableMessage = {
  role: "user" | "assistant";
  content: string;
};

export type SendMessageInput = {
  messages: SerializableMessage[];
  context: string;
};
