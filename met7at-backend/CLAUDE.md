# CLAUDE.md - Met7at Backend AI Agent

## Project Overview
Met7at Backend is a smart AI agent/chatbot platform built using **Spring Boot**, **Spring AI**, and **Google Gemini LLM**. The project's goal is to implement sophisticated **Agentic AI patterns** to create a versatile agent capable of performing complex tasks and maintaining stateful conversations.

## Tech Stack
- **Framework:** Spring Boot 3.5.11
- **Language:** Kotlin 1.9.25 (JDK 21)
- **AI Orchestration:** Spring AI 1.1.2
- **LLM:** Google Gemini (via `spring-ai-starter-model-google-genai`)
- **Memory:** In-memory chat memory (`spring-ai-starter-model-chat-memory`)
- **Build Tool:** Gradle (Kotlin DSL)

## Development Guidelines
### Build & Test Commands
- **Build the project:** `./gradlew build`
- **Run the application:** `./gradlew bootRun`
- **Run tests:** `./gradlew test`
- **Clean build:** `./gradlew clean build`

### Coding Standards
- **Kotlin Idioms:** Prefer functional paradigms, immutable data classes, and null safety.
- **Spring AI Integration:** Use `ChatClient` and `Advisor` patterns for chat logic.
- **Naming Conventions:** Use PascalCase for classes, camelCase for methods/variables.
- **Package Structure:** `refaatcrafts.space.agent.*`

## Agentic AI Guidelines
- **Goal:** Build a "smart" agent that can reason, use tools (Function Calling), and maintain context.
- **Patterns:** Implement patterns such as ReAct (Reasoning and Acting), Tool-use, and Chain-of-Thought.
- **Memory:** Leverage `ChatMemory` to maintain conversation history across turns.
- **Extensibility:** Design tool interfaces that can be easily plugged into the Gemini model via Spring AI's function calling support.

## External Resources & Tools
- **Context 7 MCP Server:** Use this server to read documentation for Spring AI, Gemini, or other integrated tools.
- **Shadcn MCP Server:** Use this server to browse and install UI components for the frontend.
- **Search:** Utilize online search capabilities to stay updated on the latest Spring AI features and AI patterns.
