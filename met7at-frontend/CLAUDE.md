# CLAUDE.md - Met7at Frontend

## Project Overview
Met7at Frontend is the user interface for the Met7at AI Agent platform. It is built with **React 19**, **Vite**, and **TanStack** libraries to provide a modern, performant, and type-safe experience.

## Tech Stack
- **Framework:** React 19 (Vite)
- **Full-stack/Routing:** TanStack Router / TanStack Start
- **State Management:** TanStack Query (v5)
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Linter/Formatter:** Biome
- **Testing:** Vitest & React Testing Library
- **Language:** TypeScript

## Development Guidelines
### Build & Test Commands
- **Development server:** `npm run dev` (runs on port 3000)
- **Build the project:** `npm run build`
- **Run tests:** `npm run test`
- **Lint & Format check:** `npm run check`
- **Format code:** `npm run format`
- **Lint code:** `npm run lint`

### Coding Standards
- **Component Pattern:** Use functional components with TypeScript interfaces for props.
- **Routing:** Use TanStack Router's file-based routing or as configured in `src/routes`.
- **Styling:** Use Tailwind CSS utility classes. Avoid custom CSS unless necessary (modular CSS is preferred if needed).
- **Data Fetching:** Use TanStack Query hooks for all API interactions.
- **Type Safety:** Ensure all props, states, and API responses are properly typed with TypeScript or Zod.

## AI Integration
- **Interaction:** The frontend communicates with the Met7at Backend AI Agent.
- **Agentic UI:** Design interfaces that can handle streaming responses, tool-call status updates, and interactive AI feedback loops.

## External Resources & Tools
- **Context 7 MCP Server:** Use for documentation on React 19, TanStack Router/Query, and Tailwind CSS 4.
- **Shadcn MCP Server:** Use to quickly add accessible and beautiful UI components.
- **Search:** Use online search for the latest TanStack Start and Tailwind 4 patterns.
