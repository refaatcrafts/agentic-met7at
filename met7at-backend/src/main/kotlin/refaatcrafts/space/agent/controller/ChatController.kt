package refaatcrafts.space.agent.controller

import org.springframework.http.MediaType
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import reactor.core.publisher.Flux
import refaatcrafts.space.agent.dto.ChatRequest
import refaatcrafts.space.agent.service.AgentService

@RestController
@RequestMapping("/api/chat")
class ChatController(private val agentService: AgentService) {

    @PostMapping("/stream", produces = [MediaType.TEXT_EVENT_STREAM_VALUE])
    fun streamChat(@RequestBody request: ChatRequest): Flux<String> =
        agentService.streamChat(request.message, request.conversationId)
}
