
import { PageHeader } from "@/components/page-header";
import ChatInterface from "./components/chat-interface";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.24))]">
        <PageHeader
            title="Ask Pashu AI"
            description="Your personal AI assistant for livestock health."
        />
        <div className="flex-1 min-h-0">
            <ChatInterface />
        </div>
    </div>
  );
}
