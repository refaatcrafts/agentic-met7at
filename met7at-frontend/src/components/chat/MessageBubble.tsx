import { Bot, User } from "lucide-react";
import { useMemo } from "react";
import type { Message } from "@/hooks/useChat";
import { parseMessageContent } from "@/lib/book-parser";
import BookCard from "./BookCard";

interface MessageBubbleProps {
	message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
	const isUser = message.role === "user";

	const segments = useMemo(
		() => (isUser ? null : parseMessageContent(message.content)),
		[isUser, message.content],
	);

	return (
		<div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
			<div
				className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
					isUser ? "bg-cyan-600" : "bg-slate-600"
				}`}
			>
				{isUser ? (
					<User size={16} className="text-white" />
				) : (
					<Bot size={16} className="text-white" />
				)}
			</div>
			<div
				className={`${segments?.some((s) => s.type === "book") ? "max-w-[85%]" : "max-w-[75%]"} rounded-2xl px-4 py-2.5 ${
					isUser ? "bg-cyan-600 text-white" : "bg-slate-700 text-gray-100"
				}`}
			>
				{isUser ? (
					<p className="whitespace-pre-wrap text-sm leading-relaxed">
						{message.content}
					</p>
				) : segments && segments.length > 0 ? (
					segments.map((segment) =>
						segment.type === "text" ? (
							<p
								key={segment.content.slice(0, 40)}
								className="whitespace-pre-wrap text-sm leading-relaxed"
							>
								{segment.content}
							</p>
						) : (
							<BookCard key={segment.data.t} book={segment.data} />
						),
					)
				) : (
					<p className="whitespace-pre-wrap text-sm leading-relaxed">
						{message.content}
						{!message.content && (
							<span className="inline-block w-2 h-4 bg-gray-400 animate-pulse rounded-sm" />
						)}
					</p>
				)}
			</div>
		</div>
	);
}
