import { SendHorizontal } from "lucide-react";
import type { KeyboardEvent } from "react";

interface ChatInputProps {
	input: string;
	setInput: (value: string) => void;
	onSend: () => void;
	isStreaming: boolean;
}

export default function ChatInput({
	input,
	setInput,
	onSend,
	isStreaming,
}: ChatInputProps) {
	const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			onSend();
		}
	};

	return (
		<div className="border-t border-slate-700 p-4">
			<div className="max-w-3xl mx-auto flex gap-3 items-end">
				<textarea
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder="Type your message..."
					rows={1}
					className="flex-1 resize-none bg-slate-700 text-white rounded-xl px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 border border-slate-600"
				/>
				<button
					type="button"
					onClick={onSend}
					disabled={!input.trim() || isStreaming}
					className="p-3 bg-cyan-600 hover:bg-cyan-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-colors"
				>
					<SendHorizontal size={20} />
				</button>
			</div>
		</div>
	);
}
