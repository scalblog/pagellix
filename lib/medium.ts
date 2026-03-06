import { XMLParser } from "fast-xml-parser"
import { articleSchema } from "@/lib/schemas"
import type { Article } from "@/lib/types"

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
}

function extractThumbnail(content: string): string | null {
  const imgMatch = content.match(/<img[^>]+src="([^"]+)"/)
  return imgMatch ? imgMatch[1] : null
}

export async function fetchMediumArticles(
  username: string,
  count: number
): Promise<Article[]> {
  try {
    const response = await fetch(
      `https://medium.com/feed/@${username}`,
      { next: { revalidate: 86400 } }
    )

    if (!response.ok) {
      return []
    }

    const xml = await response.text()
    const parser = new XMLParser({
      ignoreAttributes: false,
      isArray: (name) => name === "item",
    })
    const feed = parser.parse(xml)
    const items = feed?.rss?.channel?.item

    if (!items || !Array.isArray(items)) {
      return []
    }

    const articles: Article[] = []

    for (const item of items.slice(0, count)) {
      const contentEncoded =
        item["content:encoded"] || item.description || ""
      const rawExcerpt = stripHtml(item.description || contentEncoded)
      const excerpt =
        rawExcerpt.length > 150
          ? rawExcerpt.slice(0, 147) + "..."
          : rawExcerpt

      const article = {
        title: item.title || "",
        pubDate: item.pubDate
          ? new Date(item.pubDate).toISOString()
          : new Date().toISOString(),
        excerpt,
        link: item.link || "",
        thumbnail: extractThumbnail(contentEncoded),
      }

      const parsed = articleSchema.safeParse(article)
      if (parsed.success) {
        articles.push(parsed.data)
      }
    }

    return articles
  } catch {
    return []
  }
}
