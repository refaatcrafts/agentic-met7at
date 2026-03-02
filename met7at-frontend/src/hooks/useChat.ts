import { useCallback, useRef, useState } from "react";
import { streamChat } from "@/lib/api";

export interface Message {
	id: string;
	role: "user" | "assistant";
	content: string;
}

export function useChat(conversationId = "default") {
	const [messages, setMessages] = useState<Message[]>([]);
	const [input, setInput] = useState("");
	const [isStreaming, setIsStreaming] = useState(false);
	const assistantIdRef = useRef("");

	const sendMessage = useCallback(
		async (content?: string) => {
			const text = content ?? input;
			if (!text.trim() || isStreaming) return;

			const userMsg: Message = {
				id: crypto.randomUUID(),
				role: "user",
				content: text.trim(),
			};

			const assistantId = crypto.randomUUID();
			assistantIdRef.current = assistantId;

			const assistantMsg: Message = {
				id: assistantId,
				role: "assistant",
				content: "",
			};

			setMessages((prev) => [...prev, userMsg, assistantMsg]);
			setInput("");
			setIsStreaming(true);

			try {
				await streamChat(
					text.trim(),
					conversationId,
					(chunk) => {
						setMessages((prev) =>
							prev.map((msg) =>
								msg.id === assistantIdRef.current
									? { ...msg, content: msg.content + chunk }
									: msg,
							),
						);
					},
					() => setIsStreaming(false),
				);
			} catch {
				setMessages((prev) =>
					prev.map((msg) =>
						msg.id === assistantIdRef.current
							? {
									...msg,
									content: "Sorry, something went wrong. Please try again.",
								}
							: msg,
					),
				);
				setIsStreaming(false);
			}
		},
		[input, isStreaming, conversationId],
	);

	return { messages, input, setInput, isStreaming, sendMessage };
}
