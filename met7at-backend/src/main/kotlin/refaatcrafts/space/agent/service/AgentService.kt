package refaatcrafts.space.agent.service

import org.springframework.ai.chat.client.ChatClient
import org.springframework.stereotype.Service
import reactor.core.publisher.Flux

@Service
class AgentService(private val chatClient: ChatClient) {

    fun streamChat(message: String, conversationId: String): Flux<String> =
        chatClient.prompt()
            .user(message)
            .advisors { it.param("chat_memory_conversation_id", conversationId) }
            .stream()
            .content()
}
