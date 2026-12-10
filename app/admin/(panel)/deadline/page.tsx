import { CalendarDays, Plus } from "lucide-react"
import Link from "next/link"
import { connection } from "next/server"

import { PageHeader } from "@/components/admin/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SITE_TIME_ZONE } from "@/lib/datetime"
import { createClient } from "@/lib/supabase/server"
import { deadlineTypeLabels } from "@/lib/validation/content"

export const metadata = { title: "Deadlinelar" }

const formatter = new Intl.DateTimeFormat("uz-UZ", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: SITE_TIME_ZONE,
})

const isPast = (iso: string) => new Date(iso).getTime() < Date.now()

export default async function DeadlinesPage() {
  await connection()
  const supabase = await createClient()
  const { data: deadlines } = await supabase
    .from("deadlines")
    .select("id, title, date, type, subjects(name)")
    .order("date", { ascending: false })

  return (
    <div className="space-y-8">
      <PageHeader
        title="Deadlinelar"
        description="Imtihonlar va topshiriq muddatlari."
        actions={
          <Button asChild>
            <Link href="/admin/deadline/yangi">
              <Plus className="size-4" aria-hidden />
              Yangi deadline
            </Link>
          </Button>
        }
      />

      {!deadlines || deadlines.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="Hali deadline yoʻq"
          description="Birinchi muddatni qoʻshing."
        />
      ) : (
        <ul className="bg-card divide-y rounded-xl border">
          {deadlines.map((deadline) => {
            const past = isPast(deadline.date)
            return (
              <li key={deadline.id}>
                <Link
                  href={`/admin/deadline/${deadline.id}`}
                  className="hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 px-4 py-3 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
                >
                  <span className={past ? "min-w-0 flex-1 opacity-60" : "min-w-0 flex-1"}>
                    <span className="block truncate font-medium">{deadline.title}</span>
                    <span className="text-muted-foreground block truncate text-sm">
                      {formatter.format(new Date(deadline.date))}
                      {deadline.subjects?.name ? ` · ${deadline.subjects.name}` : ""}
                    </span>
                  </span>
                  <Badge variant="secondary">
                    {deadlineTypeLabels[deadline.type as keyof typeof deadlineTypeLabels] ??
                      deadline.type}
                  </Badge>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
