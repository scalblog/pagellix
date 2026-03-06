import { ExternalLink, ArrowRight } from "lucide-react"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Article } from "@/lib/types"

interface ArticlesProps {
  articles: Article[]
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function Articles({ articles }: ArticlesProps) {
  const mediumUrl = "https://medium.com/@scalblog"

  return (
    <section id="articles" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Articles
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Nos dernières réflexions et retours d&apos;expérience sur le
          développement web et l&apos;automatisation.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {articles.map((article) => (
            <a
              key={article.link}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="h-full transition-shadow hover:shadow-lg">
                <CardHeader>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(article.pubDate)}
                  </p>
                  <CardTitle className="line-clamp-2">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-3 text-muted-foreground">
                    {article.excerpt}
                  </p>
                </CardContent>
                <CardFooter>
                  <span className="flex items-center gap-1 text-sm font-medium text-primary">
                    Lire l&apos;article
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </CardFooter>
              </Card>
            </a>
          ))}

          <a
            href={mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <Card className="flex h-full flex-col items-center justify-center border-dashed transition-shadow hover:shadow-lg">
              <CardContent className="flex flex-col items-center gap-4 py-12">
                <ArrowRight className="h-8 w-8 text-muted-foreground transition-transform group-hover:translate-x-1" />
                <p className="text-lg font-medium">
                  Lire + d&apos;articles
                </p>
                <p className="text-sm text-muted-foreground">
                  Retrouvez tous nos articles sur Medium
                </p>
              </CardContent>
            </Card>
          </a>
        </div>
      </div>
    </section>
  )
}
