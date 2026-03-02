import { createFileRoute } from "@tanstack/react-router";
import ChatInput from "@/components/chat/ChatInput";
import MessageList from "@/components/chat/MessageList";
import { useChat } from "@/hooks/useChat";

export const Route = createFileRoute("/chat")({ component: ChatPage });

function ChatPage() {
	const { messages, input, setInput, isStreaming, sendMessage } = useChat();

	return (
		<div className="flex flex-col h-[calc(100vh-64px)] bg-slate-900">
			<MessageList messages={messages} />
			<ChatInput
				input={input}
				setInput={setInput}
				onSend={() => sendMessage()}
				isStreaming={isStreaming}
			/>
		</div>
	);
}
