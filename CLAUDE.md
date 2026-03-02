# CLAUDE.md - Met7at AI Agent Platform

## Project Overview
Met7at is an AI agent/chatbot platform with a goal of building a **real, agentic AI** — not just a simple chatbot. The agent uses **Spring AI** with **Google Gemini** models and implements agentic AI patterns (ReAct, Tool-use, Chain-of-Thought, multi-step reasoning). The frontend provides a modern conversational UI built with **React 19** and **TanStack Start**.

## Architecture

```
met7at/
├── met7at-backend/        # Spring Boot + Spring AI + Gemini (Kotlin)
├── met7at-frontend/       # React 19 + TanStack Start (TypeScript)
├── spring-ai-examples/    # Reference examples repo (patterns & implementations)
├── spring-ai-patterns.md  # Patterns reference doc (see below)
└── CLAUDE.md              # This file (root project guide)
```

### Backend (`met7at-backend/`)
- **Language:** Kotlin 1.9.25, JDK 21
- **Framework:** Spring Boot 3.5.11, Spring AI 1.1.2
- **LLM:** Google Gemini via `spring-ai-starter-model-google-genai`
- **Memory:** `spring-ai-starter-model-chat-memory` (conversation history)
- **Build:** Gradle (Kotlin DSL) — `./gradlew build`, `./gradlew bootRun`
- **Package:** `refaatcrafts.space.agent.*`
- See `met7at-backend/CLAUDE.md` for backend-specific guidelines

### Frontend (`met7at-frontend/`)
- **Language:** TypeScript 5.7
- **Framework:** React 19 + TanStack Start 1.132 + TanStack Router + TanStack Query v5
- **Styling:** Tailwind CSS 4
- **Build:** Vite 7 — `npm run dev` (port 3000), `npm run build`
- **Linting:** Biome
- See `met7at-frontend/CLAUDE.md` for frontend-specific guidelines

## Spring AI Patterns Reference
See **[spring-ai-patterns.md](spring-ai-patterns.md)** for a full catalog of agentic patterns, tool calling, advisors, memory, streaming, RAG, MCP integration, and prompt engineering techniques — all with code examples extracted from the `spring-ai-examples/` repository. Use this as a reference when implementing backend features.

## Core Goals & Agentic AI Patterns
1. **Real AI Agent** — not a wrapper around an LLM. The agent must reason, plan, use tools, and maintain context across turns.
2. **ReAct Pattern** — the agent reasons about what to do, acts (calls tools), observes results, and repeats.
3. **Tool/Function Calling** — define tools the agent can invoke via Spring AI's function calling support for Gemini.
4. **Chain-of-Thought** — encourage step-by-step reasoning in prompts and system instructions.
5. **Memory & Context** — use `ChatMemory` to persist conversation history and enable multi-turn interactions.
6. **Extensibility** — design tool interfaces so new capabilities can be plugged in easily.

## Development Workflow
- **Backend first:** Define the agent logic, tools, and API endpoints.
- **Frontend second:** Build the chat UI that streams responses and shows tool-call activity.
- **Run both:** Backend on Spring Boot default port (8080), frontend dev server on port 3000.

## Coding Standards
- No unnecessary comments in code
- Clean code and best practices
- Performance-conscious implementation
- Kotlin idioms (immutable data, null safety) on the backend
- TypeScript strict mode, proper typing on the frontend
- Tailwind utility classes for styling (no custom CSS unless necessary)
- TanStack Query for all API data fetching
- Functional components with TypeScript interfaces for React

## Available MCP Servers
- **Context7 MCP Server** — use for documentation lookup (Spring AI, Gemini, React, TanStack, Tailwind CSS, etc.)
- **Shadcn MCP Server** — use to browse and install accessible UI components for the frontend

## Key Commands

| Task | Backend | Frontend |
|------|---------|----------|
| Dev server | `./gradlew bootRun` | `npm run dev` |
| Build | `./gradlew build` | `npm run build` |
| Test | `./gradlew test` | `npm run test` |
| Lint/Format | — | `npm run check` / `npm run format` |
| Clean build | `./gradlew clean build` | — |
