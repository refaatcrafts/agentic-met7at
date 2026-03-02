package refaatcrafts.space.agent.dto

data class ChatRequest(
    val message: String,
    val conversationId: String = "default"
)
