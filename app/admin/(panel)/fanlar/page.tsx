import { GraduationCap, Plus } from "lucide-react"
import Link from "next/link"

import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Fanlar" }

export default async function SubjectsPage() {
  const supabase = await createClient()
  const { data: subjects } = await supabase
    .from("subjects")
    .select("id, name, slug, semester, is_published")
    .order("semester")
    .order("sort_order")

  return (
    <div className="space-y-8">
      <PageHeader
        title="Fanlar"
        description="Foundation fanlari semestr boʻyicha."
        actions={
          <Button asChild>
            <Link href="/admin/fanlar/yangi">
              <Plus className="size-4" aria-hidden />
              Yangi fan
            </Link>
          </Button>
        }
      />

      {!subjects || subjects.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="Hali fan yoʻq"
          description="Birinchi fanni qoʻshing."
        />
      ) : (
        <ul className="bg-card divide-y rounded-xl border">
          {subjects.map((subject) => (
            <li key={subject.id}>
              <Link
                href={`/admin/fanlar/${subject.id}`}
                className="hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 px-4 py-3 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{subject.name}</span>
                  <span className="text-muted-foreground block truncate text-sm">
                    {subject.semester}-semestr · /fanlar/{subject.slug}
                  </span>
                </span>
                <StatusBadge published={subject.is_published} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
