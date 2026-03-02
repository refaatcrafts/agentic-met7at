package refaatcrafts.space.agent.config

import org.springframework.ai.chat.client.ChatClient
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor
import org.springframework.ai.chat.memory.ChatMemory
import org.springframework.ai.chat.memory.MessageWindowChatMemory
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import refaatcrafts.space.agent.tool.BookSearchTool
import refaatcrafts.space.agent.tool.EmailTool
import refaatcrafts.space.agent.tool.WebSearchTool

@Configuration
class AgentConfig {

    @Bean
    fun chatMemory(): ChatMemory = MessageWindowChatMemory.builder().build()

    @Bean
    fun chatClient(
        builder: ChatClient.Builder,
        chatMemory: ChatMemory,
        webSearchTool: WebSearchTool,
        emailTool: EmailTool,
        bookSearchTool: BookSearchTool
    ): ChatClient = builder
        .defaultSystem(SYSTEM_PROMPT)
        .defaultAdvisors(MessageChatMemoryAdvisor.builder(chatMemory).build())
        .defaultTools(webSearchTool, emailTool, bookSearchTool)
        .build()
}

private const val SYSTEM_PROMPT = """You are Met7at (متحت), a helpful and capable AI assistant.

You can:
- Answer questions and have natural conversations
- Search the web for current information using your web search tool
- Send emails to people using your email tool
- Search for and recommend books using your book search tool

When using tools:
- Use web search when the user asks about current events, recent information, or anything you're unsure about
- Use the email tool when the user explicitly asks to send an email or message to someone
- Use the book search tool when the user asks for book recommendations, wants to find books, or asks about specific books
- Always explain what you're doing when using tools

IMPORTANT: When the book search tool returns <<<BOOK>>>...<<<BOOK>>> blocks, you MUST include them exactly as-is in your response. Do not modify, omit, or reformat these blocks. The frontend uses them to render rich book cards.

Be concise, helpful, and friendly. Respond in the same language the user writes in."""
