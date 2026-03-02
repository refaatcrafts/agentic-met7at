# Met7at - AI Agent Platform

Met7at (متحت) is an agentic AI platform that goes beyond simple chatbots. It builds a real AI agent that can reason, plan, use tools, and maintain context across conversations — powered by **Spring AI** with **Google Gemini** on the backend and a modern **React 19** chat interface on the frontend.

## What It Does

Met7at is an AI assistant that doesn't just answer questions — it takes action. The agent follows the **ReAct pattern** (Reason → Act → Observe → Repeat), deciding on its own when and how to use tools to fulfill user requests.

### Agent Capabilities

- **Natural Conversation** — Multi-turn dialogue with full conversation memory across messages
- **Web Search** — Searches the web in real-time via DuckDuckGo to answer questions about current events, facts, or anything requiring up-to-date information
- **Send Emails** — Composes and sends emails on your behalf through Brevo (Sendinblue) SMTP
- **Book Recommendations** — Searches a curated book database and presents rich book cards with covers, ratings, and links

The agent autonomously decides which tools to use based on your request — no manual selection needed.

## Tech Stack

### Backend
| | |
|---|---|
| Language | Kotlin (JDK 21) |
| Framework | Spring Boot 3.5 + Spring AI 1.1 |
| LLM | Google Gemini |
| Streaming | Server-Sent Events (SSE) |
| Memory | Spring AI ChatMemory (sliding window) |

### Frontend
| | |
|---|---|
| Language | TypeScript (strict mode) |
| Framework | React 19 + TanStack Start |
| Routing | TanStack Router (file-based) |
| Data Fetching | TanStack Query v5 |
| Styling | Tailwind CSS 4 |

## Architecture

```
met7at/
├── met7at-backend/     # Spring Boot API — agent logic, tools, streaming
├── met7at-frontend/    # React chat UI — real-time streaming interface
└── spring-ai-patterns.md
```

**Data flow:**
1. User sends a message from the chat UI
2. Backend receives it, loads conversation history, and sends it to Gemini with available tools
3. Gemini reasons about the request and autonomously calls tools (web search, email, books) as needed
4. Response streams back to the frontend in real-time via SSE
5. Frontend renders text and rich content (book cards) inline as chunks arrive

## Getting Started

### Prerequisites
- JDK 21
- Node.js 18+
- Google Gemini API key
- (Optional) Brevo API key for email functionality

### Backend

```bash
cd met7at-backend

# Set your Gemini API key
export SPRING_AI_GOOGLE_GEMINI_API_KEY=your-key-here

# Optional: email tool configuration
export MET7AT_BREVO_API_KEY=your-brevo-key
export MET7AT_BREVO_SENDER_NAME="Met7at"
export MET7AT_BREVO_SENDER_EMAIL=you@example.com

# Run
./gradlew bootRun
```

Backend starts on `http://localhost:8080`.

### Frontend

```bash
cd met7at-frontend
npm install
npm run dev
```

Frontend starts on `http://localhost:3000`.

## Key Commands

| Task | Backend | Frontend |
|------|---------|----------|
| Dev server | `./gradlew bootRun` | `npm run dev` |
| Build | `./gradlew build` | `npm run build` |
| Test | `./gradlew test` | `npm run test` |
| Lint/Format | — | `npm run check` / `npm run format` |

## Agentic AI Patterns

Met7at implements several agentic AI patterns:

- **ReAct** — The agent reasons about what to do, acts by calling tools, observes results, and iterates
- **Tool/Function Calling** — Spring AI's function calling wires Kotlin functions directly to Gemini's tool-use capabilities
- **Chain-of-Thought** — System prompts encourage step-by-step reasoning
- **Conversation Memory** — Sliding window memory maintains context across turns within a session
- **Streaming** — Responses stream token-by-token for a responsive user experience
