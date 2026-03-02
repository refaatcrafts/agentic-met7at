import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Globe, Mail, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	const features = [
		{
			icon: <Bot className="w-10 h-10 text-cyan-400" />,
			title: "Agentic AI",
			description:
				"Powered by Google Gemini with ReAct reasoning, tool-use, and multi-step planning.",
		},
		{
			icon: <Globe className="w-10 h-10 text-cyan-400" />,
			title: "Web Search",
			description:
				"Search the internet for real-time information and current events.",
		},
		{
			icon: <Mail className="w-10 h-10 text-cyan-400" />,
			title: "Send Emails",
			description: "Send emails to anyone directly through the AI agent via Brevo.",
		},
	];

	return (
		<div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
			<section className="relative py-24 px-6 text-center">
				<div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10" />
				<div className="relative max-w-3xl mx-auto">
					<p className="text-6xl mb-6">🤖</p>
					<h1 className="text-5xl md:text-6xl font-black text-white mb-4">
						Met7at{" "}
						<span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
							AI Agent
						</span>
					</h1>
					<p className="text-xl text-gray-300 mb-8 max-w-xl mx-auto">
						A real AI agent that reasons, searches the web, and takes actions —
						not just a chatbot.
					</p>
					<Link
						to="/chat"
						className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-cyan-500/30"
					>
						<MessageSquare size={20} />
						Start Chatting
					</Link>
				</div>
			</section>

			<section className="py-16 px-6 max-w-4xl mx-auto">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{features.map((feature) => (
						<div
							key={feature.title}
							className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all"
						>
							<div className="mb-4">{feature.icon}</div>
							<h3 className="text-lg font-semibold text-white mb-2">
								{feature.title}
							</h3>
							<p className="text-gray-400 text-sm leading-relaxed">
								{feature.description}
							</p>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}
