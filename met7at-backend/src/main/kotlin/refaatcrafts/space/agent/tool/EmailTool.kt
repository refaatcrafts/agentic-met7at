package refaatcrafts.space.agent.tool

import org.springframework.ai.tool.annotation.Tool
import org.springframework.ai.tool.annotation.ToolParam
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component
import org.springframework.web.client.RestClient

@Component
class EmailTool(
    @Value("\${met7at.brevo.api-key:}") private val apiKey: String,
    @Value("\${met7at.brevo.sender-name:}") private val senderName: String,
    @Value("\${met7at.brevo.sender-email:}") private val senderEmail: String
) {

    private val restClient = RestClient.create()

    @Tool(description = "Send an email to a recipient. Use this when the user asks to send an email or message to someone via email.")
    fun sendEmail(
        @ToolParam(description = "The recipient's email address") to: String,
        @ToolParam(description = "The email subject line") subject: String,
        @ToolParam(description = "The email body content in HTML or plain text") body: String
    ): String {
        if (apiKey.isBlank()) {
            return "Brevo API key is not configured."
        }

        return try {
            val payload = mapOf(
                "sender" to mapOf("name" to senderName, "email" to senderEmail),
                "to" to listOf(mapOf("email" to to)),
                "subject" to subject,
                "htmlContent" to body
            )

            restClient.post()
                .uri("https://api.brevo.com/v3/smtp/email")
                .header("api-key", apiKey)
                .header("Content-Type", "application/json")
                .body(payload)
                .retrieve()
                .toBodilessEntity()

            "Email sent successfully to $to with subject \"$subject\""
        } catch (e: Exception) {
            "Failed to send email: ${e.message}"
        }
    }
}
