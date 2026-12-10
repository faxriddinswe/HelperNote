import { CalendarClock, FileText, GraduationCap, Network, type LucideIcon } from "lucide-react"

import { connection } from "next/server"

import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Boshqaruv" }

interface Stat {
  label: string
  value: number
  icon: LucideIcon
}

export default async function AdminDashboardPage() {
  await connection() // "now" is request-time data
  const supabase = await createClient()
  const nowIso = new Date().toISOString()

  const [articles, subjects, nodes, deadlines] = await Promise.all([
    supabase.from("articles").select("*", { count: "exact", head: true }),
    supabase.from("subjects").select("*", { count: "exact", head: true }),
    supabase.from("roadmap_nodes").select("*", { count: "exact", head: true }),
    supabase.from("deadlines").select("*", { count: "exact", head: true }).gte("date", nowIso),
  ])

  const stats: Stat[] = [
    { label: "Maqolalar", value: articles.count ?? 0, icon: FileText },
    { label: "Fanlar", value: subjects.count ?? 0, icon: GraduationCap },
    { label: "Roadmap tugunlari", value: nodes.count ?? 0, icon: Network },
    { label: "Yaqinlashayotgan deadlinelar", value: deadlines.count ?? 0, icon: CalendarClock },
  ]

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold sm:text-3xl">Boshqaruv</h1>
        <p className="text-muted-foreground">Sayt kontentining qisqacha koʻrinishi.</p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-card shadow-soft rounded-xl border p-5">
            <div className="text-muted-foreground flex items-center justify-between">
              <dt className="text-sm">{label}</dt>
              <Icon className="size-4" aria-hidden />
            </div>
            <dd className="mt-3 text-3xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
