import { BookOpen, Star } from "lucide-react";
import type { BookData } from "@/lib/book-parser";

interface BookCardProps {
	book: BookData;
}

export default function BookCard({ book }: BookCardProps) {
	return (
		<a
			href={book.url || undefined}
			target="_blank"
			rel="noopener noreferrer"
			className="flex gap-3 bg-slate-800 border border-slate-600 rounded-xl p-3 my-2 hover:border-cyan-500/50 transition-colors"
		>
			<div className="flex-shrink-0 w-20 h-28 rounded-lg overflow-hidden bg-slate-700 flex items-center justify-center">
				{book.img ? (
					<img
						src={book.img}
						alt={book.t}
						className="w-full h-full object-cover"
					/>
				) : (
					<BookOpen size={24} className="text-slate-400" />
				)}
			</div>
			<div className="flex-1 min-w-0">
				<h4 className="font-semibold text-sm text-white truncate">{book.t}</h4>
				<p className="text-xs text-slate-400 mt-0.5">{book.a}</p>
				{book.d && (
					<p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
						{book.d}
					</p>
				)}
				<div className="flex items-center gap-3 mt-2">
					{book.r > 0 && (
						<span className="flex items-center gap-1 text-xs text-amber-400">
							<Star size={12} fill="currentColor" />
							{book.r.toFixed(1)}
						</span>
					)}
					{book.p > 0 && (
						<span className="text-xs text-slate-500">{book.p} pages</span>
					)}
					{book.url && (
						<span className="text-xs text-cyan-400 ml-auto">Google Books</span>
					)}
				</div>
			</div>
		</a>
	);
}
