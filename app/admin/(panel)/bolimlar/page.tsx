import { FolderTree, Plus } from "lucide-react"
import Link from "next/link"

import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Boʻlimlar" }

export default async function SectionsPage() {
  const supabase = await createClient()
  const { data: sections } = await supabase
    .from("sections")
    .select("id, slug, title, description, sort_order, articles(count)")
    .order("sort_order")

  return (
    <div className="space-y-8">
      <PageHeader
        title="Boʻlimlar"
        description="Maqolalar guruhlanadigan boʻlimlar."
        actions={
          <Button asChild>
            <Link href="/admin/bolimlar/yangi">
              <Plus className="size-4" aria-hidden />
              Yangi boʻlim
            </Link>
          </Button>
        }
      />

      {!sections || sections.length === 0 ? (
        <EmptyState
          icon={FolderTree}
          title="Hali boʻlim yoʻq"
          description="Birinchi boʻlimni yarating, keyin unga maqolalar qoʻshasiz."
        />
      ) : (
        <ul className="bg-card divide-y rounded-xl border">
          {sections.map((section) => (
            <li key={section.id}>
              <Link
                href={`/admin/bolimlar/${section.id}`}
                className="hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 px-4 py-3 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
              >
                <span className="text-muted-foreground w-8 text-sm tabular-nums">
                  {section.sort_order}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{section.title}</span>
                  <span className="text-muted-foreground block truncate text-sm">
                    /bolimlar/{section.slug}
                  </span>
                </span>
                <span className="text-muted-foreground text-sm">
                  {section.articles[0]?.count ?? 0} maqola
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
