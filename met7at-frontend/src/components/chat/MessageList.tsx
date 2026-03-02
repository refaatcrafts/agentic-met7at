import { useEffect, useRef } from "react";
import type { Message } from "@/hooks/useChat";
import MessageBubble from "./MessageBubble";

interface MessageListProps {
	messages: Message[];
}

export default function MessageList({ messages }: MessageListProps) {
	const bottomRef = useRef<HTMLDivElement>(null);
	const lastMessage = messages[messages.length - 1];
	const scrollTrigger = lastMessage
		? `${lastMessage.id}-${lastMessage.content.length}`
		: "";

	// biome-ignore lint/correctness/useExhaustiveDependencies: scroll on new content
	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [scrollTrigger]);

	if (messages.length === 0) {
		return (
			<div className="flex-1 flex items-center justify-center">
				<div className="text-center">
					<p className="text-4xl mb-4">🤖</p>
					<h2 className="text-xl font-semibold text-white mb-2">
						Met7at AI Agent
					</h2>
					<p className="text-gray-400 max-w-md">
						Ask me anything, search the web, or send emails.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="flex-1 overflow-y-auto p-4 space-y-4">
			{messages.map((msg) => (
				<MessageBubble key={msg.id} message={msg} />
			))}
			<div ref={bottomRef} />
		</div>
	);
}
