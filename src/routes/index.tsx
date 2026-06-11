import { createFileRoute } from "@tanstack/react-router";
import { ChatBot } from "../components/chatbot";
export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <ChatBot />;
}
