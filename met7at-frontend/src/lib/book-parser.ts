export interface BookData {
	t: string;
	a: string;
	d: string;
	img: string;
	url: string;
	r: number;
	p: number;
}

export type MessageSegment =
	| { type: "text"; content: string }
	| { type: "book"; data: BookData };

const BOOK_MARKER_REGEX = /<<<BOOK>>>([\s\S]*?)<<<BOOK>>>/g;
const INCOMPLETE_MARKER = /<<<BOOK>>>[^<]*$/;

export function parseMessageContent(content: string): MessageSegment[] {
	const cleaned = content.replace(INCOMPLETE_MARKER, "");
	const segments: MessageSegment[] = [];
	let lastIndex = 0;

	for (const match of cleaned.matchAll(BOOK_MARKER_REGEX)) {
		const matchIndex = match.index ?? 0;
		if (matchIndex > lastIndex) {
			const text = cleaned.slice(lastIndex, matchIndex).trim();
			if (text) segments.push({ type: "text", content: text });
		}

		try {
			const data = JSON.parse(match[1]) as BookData;
			segments.push({ type: "book", data });
		} catch {
			// skip malformed JSON
		}

		lastIndex = matchIndex + match[0].length;
	}

	if (lastIndex < cleaned.length) {
		const text = cleaned.slice(lastIndex).trim();
		if (text) segments.push({ type: "text", content: text });
	}

	return segments;
}
