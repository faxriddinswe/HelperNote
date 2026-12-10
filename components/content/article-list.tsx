import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { formatDate } from "@/lib/format"
import type { ArticleSummary } from "@/lib/data/public"

export function ArticleList({ articles }: { articles: ArticleSummary[] }) {
  return (
    <ul className="bg-card divide-y rounded-2xl border">
      {articles.map((article) => (
        <li key={article.id}>
          <Link
            href={`/maqola/${article.slug}`}
            className="group hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 p-5 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
          >
            <span className="min-w-0 flex-1 space-y-1">
              <span className="block font-medium">{article.title}</span>
              {article.excerpt && (
                <span className="text-muted-foreground line-clamp-2 block text-sm">
                  {article.excerpt}
                </span>
              )}
              <span className="text-muted-foreground block text-xs">
                {formatDate(article.updated_at)}
              </span>
            </span>
            <ArrowRight
              className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}
