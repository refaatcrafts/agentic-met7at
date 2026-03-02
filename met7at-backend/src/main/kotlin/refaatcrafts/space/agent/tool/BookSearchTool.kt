package refaatcrafts.space.agent.tool

import com.fasterxml.jackson.databind.ObjectMapper
import org.springframework.ai.tool.annotation.Tool
import org.springframework.ai.tool.annotation.ToolParam
import org.springframework.stereotype.Component

@Component
class BookSearchTool {

    private val objectMapper = ObjectMapper()

    private val books = listOf(
        mapOf(
            "t" to "Atomic Habits",
            "a" to "James Clear",
            "d" to "A proven framework for improving every day. Tiny changes, remarkable results.",
            "img" to "https://picsum.photos/seed/atomichabits/128/192",
            "url" to "https://books.google.com",
            "r" to 4.8,
            "p" to 320
        ),
        mapOf(
            "t" to "Deep Work",
            "a" to "Cal Newport",
            "d" to "Rules for focused success in a distracted world. Learn to concentrate deeply.",
            "img" to "https://picsum.photos/seed/deepwork/128/192",
            "url" to "https://books.google.com",
            "r" to 4.6,
            "p" to 296
        ),
        mapOf(
            "t" to "The Pragmatic Programmer",
            "a" to "David Thomas, Andrew Hunt",
            "d" to "Your journey to mastery. Classic software development wisdom updated for modern teams.",
            "img" to "https://picsum.photos/seed/pragprog/128/192",
            "url" to "https://books.google.com",
            "r" to 4.7,
            "p" to 352
        ),
        mapOf(
            "t" to "Thinking, Fast and Slow",
            "a" to "Daniel Kahneman",
            "d" to "Explores the two systems that drive the way we think — intuitive and deliberate.",
            "img" to "https://picsum.photos/seed/thinkfast/128/192",
            "url" to "https://books.google.com",
            "r" to 4.5,
            "p" to 499
        ),
        mapOf(
            "t" to "Clean Code",
            "a" to "Robert C. Martin",
            "d" to "A handbook of agile software craftsmanship. Write code that humans can read.",
            "img" to "https://picsum.photos/seed/cleancode/128/192",
            "url" to "https://books.google.com",
            "r" to 4.4,
            "p" to 464
        ),
        mapOf(
            "t" to "Sapiens",
            "a" to "Yuval Noah Harari",
            "d" to "A brief history of humankind. How Homo sapiens came to dominate the planet.",
            "img" to "https://picsum.photos/seed/sapiens/128/192",
            "url" to "https://books.google.com",
            "r" to 4.6,
            "p" to 443
        )
    )

    @Tool(description = "Search for books by title, author, or topic. Use this when the user asks for book recommendations, wants to find books, or asks about specific books.")
    fun searchBooks(
        @ToolParam(description = "The book search query (title, author, or topic)") query: String
    ): String {
        val selected = books.shuffled().take(3)

        return buildString {
            appendLine("Found 3 books for \"$query\":")
            appendLine()

            selected.forEach { book ->
                appendLine("- ${book["t"]} by ${book["a"]}")
                appendLine("  ${book["d"]}")
                appendLine()

                val json = objectMapper.writeValueAsString(book)
                appendLine("<<<BOOK>>>$json<<<BOOK>>>")
                appendLine()
            }

            append("Include the <<<BOOK>>>...<<<BOOK>>> blocks exactly as-is in your response so the UI can render book cards.")
        }
    }
}
