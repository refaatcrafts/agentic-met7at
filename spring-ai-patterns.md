# Spring AI Patterns & Examples Reference

Reference repository: `spring-ai-examples/`

---

## Agentic Patterns

### 1. Chain Workflow
**Location:** `agentic-patterns/chain-workflow/`

Sequential LLM calls where each step's output feeds into the next. Trades latency for accuracy by decomposing tasks into focused subtasks.

**When to use:** Task can be cleanly decomposed into fixed sequential steps (extract → transform → format).

**Key API:**
```kotlin
val step1Result = chatClient.prompt().user("Step 1: $input").call().content()
val step2Result = chatClient.prompt().user("Step 2: $step1Result").call().content()
```

---

### 2. Orchestrator-Workers
**Location:** `agentic-patterns/orchestrator-workers/`

A central LLM (orchestrator) analyzes the task, dynamically breaks it into subtasks, workers execute in parallel, then a synthesizer combines results.

**When to use:** Complex tasks where subtasks can't be predicted upfront (coding, multi-faceted analysis).

**Key API:**
```kotlin
// Orchestrator decides subtasks
val plan = chatClient.prompt().user(task).call().entity(OrchestratorResponse::class.java)
// Workers execute in parallel
val results = plan.tasks.parallelStream().map { worker(it) }.toList()
// Synthesize
val final = chatClient.prompt().user("Combine: $results").call().content()
```

**Data classes:**
- `Task(type, description)` — subtask definition
- `OrchestratorResponse(analysis, tasks)` — orchestrator output

---

### 3. Parallelization Workflow
**Location:** `agentic-patterns/parallelization-workflow/`

Concurrent LLM calls with aggregation. Two variants:
- **Sectioning:** Break task into independent subtasks processed concurrently
- **Voting:** Run identical prompts multiple times for diverse perspectives

**When to use:** Independent subtasks, batch processing, consensus-based decisions.

**Key API:**
```kotlin
val futures = tasks.map { task ->
    CompletableFuture.supplyAsync({ chatClient.prompt().user(task).call().content() }, executor)
}
CompletableFuture.allOf(*futures.toTypedArray()).join()
```

---

### 4. Evaluator-Optimizer
**Location:** `agentic-patterns/evaluator-optimizer/`

Iterative loop: generator creates/refines a solution, evaluator scores it and provides feedback. Repeats until quality threshold is met.

**When to use:** Code generation, content creation, translation — anything benefiting from iterative refinement.

**Key API:**
```kotlin
var generation = generator.prompt().user(task).call().entity(Generation::class.java)
var evaluation = evaluator.prompt().user(generation.response).call().entity(EvaluationResponse::class.java)
while (evaluation.evaluation != Evaluation.PASS && attempts < maxAttempts) {
    generation = generator.prompt().user("Refine based on: ${evaluation.feedback}").call().entity(Generation::class.java)
    evaluation = evaluator.prompt().user(generation.response).call().entity(EvaluationResponse::class.java)
}
```

**Data classes:**
- `Generation(thoughts, response)`
- `EvaluationResponse(evaluation, feedback)` — evaluation is PASS / NEEDS_IMPROVEMENT / FAIL

---

### 5. Routing Workflow
**Location:** `agentic-patterns/routing-workflow/`

Content classification determines which specialized prompt handles the request.

**When to use:** Customer support routing, content moderation, query-type-specific handling.

**Key API:**
```kotlin
val route = chatClient.prompt().user("Classify: $input").call().entity(RoutingResponse::class.java)
val result = chatClient.prompt().system(specializedPrompts[route.category]).user(input).call().content()
```

---

## Agents

### Reflection Agent
**Location:** `agents/reflection/`

Two ChatClients work in a loop: one generates code, the other critiques it. The critique feeds back to the generator until the critic outputs `<OK>`.

**Key API:**
```kotlin
val generateClient = ChatClient.builder(chatModel)
    .defaultSystem("You are a code generator...")
    .defaultAdvisors(MessageChatMemoryAdvisor(memory))
    .build()

val critiqueClient = ChatClient.builder(chatModel)
    .defaultSystem("You are a code reviewer... output <OK> when satisfied")
    .defaultAdvisors(MessageChatMemoryAdvisor(memory))
    .build()
```

---

## Advisors

### ToolCallAdvisor
Handles automatic tool/function execution in the advisor chain.

```kotlin
ChatClient.builder(chatModel)
    .defaultAdvisors(ToolCallAdvisor.builder().build())
    .build()
```

### Custom Advisor (BaseAdvisor)
Implement `BaseAdvisor` with `before()` and `after()` hooks for request/response interception (logging, metrics, etc.).

### Self-Refine Evaluation Advisor
**Location:** `advisors/evaluation-recursive-advisor-demo/`

Implements `CallAdvisor` + `StreamAdvisor`. Evaluates LLM responses with LLM-as-a-Judge, retries if quality is below threshold.

**Config:**
- `successRating(1-4)` — minimum acceptable score
- `maxRepeatAttempts(n)` — max retries
- `skipEvaluationPredicate()` — skip for tool calls

### Tool Argument Augmenter
**Location:** `advisors/tool-argument-augmenter-demo/`

Extends tool calls with reasoning metadata (inner thoughts, confidence, memory notes) via `AugmentedToolCallbackProvider`.

---

## Tool/Function Calling

### @Tool Annotation
```kotlin
@Tool("Get current weather for a location")
fun currentWeather(@ToolParam("City name") city: String): WeatherResponse {
    return weatherService.getWeather(city)
}
```

### FunctionToolCallback (Kotlin Lambda)
```kotlin
@Bean
fun currentWeather(): (WeatherRequest) -> WeatherResponse = { request ->
    weatherService.apply(request)
}

@Bean
fun weatherTool(currentWeather: (WeatherRequest) -> WeatherResponse): ToolCallback {
    return FunctionToolCallback.builder("WeatherInfo", currentWeather)
        .description("Find weather conditions")
        .inputType(WeatherRequest::class.java)
        .build()
}
```

### Using Tools with ChatClient
```kotlin
chatClient.prompt()
    .user("What's the weather in Cairo?")
    .toolNames("WeatherInfo")
    .call().content()

// Or register defaults
ChatClient.builder(chatModel)
    .defaultTools(weatherToolObject)
    .build()
```

---

## Memory & Conversation History

```kotlin
val memory = MessageWindowChatMemory.builder().build()

val chatClient = ChatClient.builder(chatModel)
    .defaultAdvisors(MessageChatMemoryAdvisor(memory))
    .build()
```

---

## Structured Output

```kotlin
// Parse to data class
data class Joke(val setup: String, val punchline: String)
val joke = chatClient.prompt().user("Tell a joke").call().entity<Joke>()

// Parse to record (Java)
chatClient.prompt().user(task).call().entity(OrchestratorResponse::class.java)
```

---

## RAG (Retrieval-Augmented Generation)
**Location:** `kotlin/rag-with-kotlin/`

```kotlin
// Load docs into VectorStore
vectorStore.add(documents)

// Query with RAG advisor
val client = ChatClient.builder(chatModel)
    .defaultAdvisors(QuestionAnswerAdvisor(vectorStore))
    .defaultSystem("You are a helpful assistant...")
    .build()
```

---

## Streaming Responses (SSE)

```kotlin
@GetMapping("/stream", produces = [MediaType.TEXT_EVENT_STREAM_VALUE])
fun stream(@RequestParam message: String): Flux<ChatResponse> {
    return chatModel.stream(Prompt(UserMessage(message)))
}
```

---

## MCP (Model Context Protocol) Integration
**Location:** `model-context-protocol/`

### Client Setup
```kotlin
val mcpClient = McpClient.sync(
    StdioClientTransport(
        ServerParameters.builder("npx")
            .args("-y", "@modelcontextprotocol/server-filesystem", "target")
            .build()
    )
).build()

val chatClient = ChatClient.builder(chatModel)
    .defaultToolCallbacks(SyncMcpToolCallbackProvider(listOf(mcpClient)))
    .build()
```

### @McpTool Annotations (Server)
Expose methods as MCP tools using `@McpTool` annotation, discovered via `MethodToolCallbackProvider`.

---

## Prompt Engineering Patterns
**Location:** `prompt-engineering/prompt-engineering-patterns/`

| Pattern | Description |
|---------|-------------|
| Zero-shot | Direct instruction, no examples |
| Few-shot | Provide examples to guide behavior |
| System prompting | Set overall context/persona |
| Role prompting | Act as specific role ("You are a travel guide") |
| Chain of Thought | "Let's think step by step" |
| Self-consistency | Multiple iterations with voting |
| Tree of Thoughts | Multi-level reasoning tree |
| Step-back | Ask abstracting question first, use answer as context |
| Auto prompt engineering | Use LLM to generate/evaluate prompt variants |

---

## Kotlin-Specific Patterns

- Use `data class` for all request/response types
- Use `.entity<T>()` reified generics for structured output
- Lambda-based tool callbacks via `@Bean` functions
- `beans { }` DSL for functional bean registration
- Extension functions for Spring AI client calls
