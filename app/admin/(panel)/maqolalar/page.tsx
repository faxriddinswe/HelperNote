import { FileText, Plus } from "lucide-react"
import Link from "next/link"

import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Maqolalar" }

export default async function ArticlesPage() {
  const supabase = await createClient()
  const { data: articles } = await supabase
    .from("articles")
    .select("id, title, slug, is_published, updated_at, sections(title)")
    .order("updated_at", { ascending: false })

  return (
    <div className="space-y-8">
      <PageHeader
        title="Maqolalar"
        description="Barcha maqolalar, qoralamalar ham shu yerda."
        actions={
          <Button asChild>
            <Link href="/admin/maqolalar/yangi">
              <Plus className="size-4" aria-hidden />
              Yangi maqola
            </Link>
          </Button>
        }
      />

      {!articles || articles.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="Hali maqola yoʻq"
          description="Birinchi maqolangizni yozing."
          action={
            <Button asChild>
              <Link href="/admin/maqolalar/yangi">Maqola yozish</Link>
            </Button>
          }
        />
      ) : (
        <ul className="bg-card divide-y rounded-xl border">
          {articles.map((article) => (
            <li key={article.id}>
              <Link
                href={`/admin/maqolalar/${article.id}`}
                className="hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 px-4 py-3 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{article.title}</span>
                  <span className="text-muted-foreground block truncate text-sm">
                    {article.sections?.title} · /maqola/{article.slug}
                  </span>
                </span>
                <StatusBadge published={article.is_published} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
