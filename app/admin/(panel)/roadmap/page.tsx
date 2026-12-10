import { Map, Plus } from "lucide-react"
import Link from "next/link"
import { connection } from "next/server"

import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Roadmap" }

export default async function AdminRoadmapPage() {
  await connection()
  const supabase = await createClient()
  const { data } = await supabase
    .from("tracks")
    .select("id, title, slug, parent_id, sort_order, is_published")
    .order("sort_order")
  const tracks = data ?? []
  const tops = tracks.filter((t) => t.parent_id === null)
  const rows = tops.flatMap((t) => [
    { ...t, depth: 0 },
    ...tracks.filter((c) => c.parent_id === t.id).map((c) => ({ ...c, depth: 1 })),
  ])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Roadmap"
        description="Yoʻnalishlar va ularning mavzular daraxti."
        actions={
          <Button asChild>
            <Link href="/admin/roadmap/yangi">
              <Plus className="size-4" aria-hidden />
              Yangi yoʻnalish
            </Link>
          </Button>
        }
      />
      {rows.length === 0 ? (
        <EmptyState
          icon={Map}
          title="Hali yoʻnalish yoʻq"
          description="Birinchi yoʻnalishni yarating."
        />
      ) : (
        <ul className="bg-card divide-y rounded-xl border">
          {rows.map((track) => (
            <li key={track.id}>
              <Link
                href={`/admin/roadmap/${track.id}`}
                className="hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 px-4 py-3 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
                style={{ paddingLeft: `${1 + track.depth * 1.5}rem` }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{track.title}</span>
                  <span className="text-muted-foreground block truncate text-sm">
                    /roadmap/{track.slug}
                  </span>
                </span>
                <StatusBadge published={track.is_published} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
