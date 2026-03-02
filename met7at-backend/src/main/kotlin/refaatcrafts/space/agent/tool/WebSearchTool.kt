package refaatcrafts.space.agent.tool

import com.fasterxml.jackson.databind.JsonNode
import org.springframework.ai.tool.annotation.Tool
import org.springframework.ai.tool.annotation.ToolParam
import org.springframework.stereotype.Component
import org.springframework.web.client.RestClient

@Component
class WebSearchTool {

    private val restClient = RestClient.create()

    @Tool(description = "Search the web for current information. Use this when the user asks about recent events, news, or anything you need up-to-date information for.")
    fun searchWeb(
        @ToolParam(description = "The search query") query: String
    ): String {
        return try {
            val response = restClient.get()
                .uri("https://api.duckduckgo.com/?q={query}&format=json&no_html=1&skip_disambig=1", query)
                .retrieve()
                .body(JsonNode::class.java)
                ?: return "No results found for: $query"

            buildString {
                val abstract = response.path("AbstractText").asText("")
                if (abstract.isNotBlank()) {
                    appendLine("Summary: $abstract")
                    appendLine("Source: ${response.path("AbstractSource").asText("")}")
                    appendLine("URL: ${response.path("AbstractURL").asText("")}")
                    appendLine()
                }

                val relatedTopics = response.path("RelatedTopics")
                if (relatedTopics.isArray && relatedTopics.size() > 0) {
                    appendLine("Related results:")
                    relatedTopics.take(5).forEach { topic ->
                        val text = topic.path("Text").asText("")
                        val url = topic.path("FirstURL").asText("")
                        if (text.isNotBlank()) {
                            appendLine("- $text")
                            if (url.isNotBlank()) appendLine("  URL: $url")
                        }
                    }
                }

                if (isBlank()) append("No detailed results found for: $query. Try rephrasing your search query.")
            }
        } catch (e: Exception) {
            "Web search failed: ${e.message}. Try again or rephrase the query."
        }
    }
}
