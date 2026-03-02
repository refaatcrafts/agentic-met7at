const API_BASE = "http://localhost:8080/api";

export async function streamChat(
	message: string,
	conversationId: string,
	onChunk: (chunk: string) => void,
	onDone: () => void,
): Promise<void> {
	const response = await fetch(`${API_BASE}/chat/stream`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ message, conversationId }),
	});

	if (!response.ok) {
		throw new Error(`Chat request failed: ${response.status}`);
	}

	const reader = response.body?.getReader();
	if (!reader) {
		throw new Error("No response body");
	}

	const decoder = new TextDecoder();

	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;

			const text = decoder.decode(value, { stream: true });
			const lines = text.split("\n");

			for (const line of lines) {
				if (line.startsWith("data:")) {
					const data = line.slice(5);
					if (data.trim()) {
						onChunk(data);
					}
				}
			}
		}
	} finally {
		reader.releaseLock();
		onDone();
	}
}
