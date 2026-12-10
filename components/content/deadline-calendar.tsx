"use client"

import { CalendarClock } from "lucide-react"
import { useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import type { DeadlineItem } from "@/lib/data/public"
import { formatCountdown, formatDateTime, monthGroup } from "@/lib/format"
import { cn } from "@/lib/utils"
import { deadlineTypeLabels, deadlineTypes } from "@/lib/validation/content"
import { useNow } from "./use-now"

type Filter = "all" | (typeof deadlineTypes)[number]

function DeadlineRow({ deadline, now }: { deadline: DeadlineItem; now: number }) {
  const countdown = formatCountdown(deadline.date, now)
  return (
    <li
      className={cn(
        "bg-card flex items-start gap-4 rounded-xl border p-4",
        countdown.past && "opacity-60",
      )}
    >
      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-medium">{deadline.title}</p>
        <p className="text-muted-foreground text-sm">
          {formatDateTime(deadline.date)} ·{" "}
          {deadlineTypeLabels[deadline.type as keyof typeof deadlineTypeLabels] ?? deadline.type}
          {deadline.subject ? ` · ${deadline.subject.name}` : ""}
        </p>
        {deadline.description && (
          <p className="text-muted-foreground text-sm">{deadline.description}</p>
        )}
      </div>
      <span
        className={cn(
          "shrink-0 rounded-full px-3 py-1 text-xs font-medium",
          countdown.urgent
            ? "bg-destructive/10 text-destructive"
            : "bg-muted text-muted-foreground",
        )}
      >
        {countdown.text}
      </span>
    </li>
  )
}

export function DeadlineCalendar({ deadlines }: { deadlines: DeadlineItem[] }) {
  const now = useNow()
  const [filter, setFilter] = useState<Filter>("all")

  if (now === null) {
    return (
      <div className="space-y-3" aria-hidden>
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-20 rounded-xl" />
        ))}
      </div>
    )
  }

  const filtered = deadlines.filter((d) => filter === "all" || d.type === filter)
  const upcoming = filtered.filter((d) => new Date(d.date).getTime() > now)
  const past = filtered.filter((d) => new Date(d.date).getTime() <= now).reverse()

  const months = new Map<string, { label: string; items: DeadlineItem[] }>()
  for (const d of upcoming) {
    const { key, label } = monthGroup(d.date)
    const group = months.get(key) ?? { label, items: [] }
    group.items.push(d)
    months.set(key, group)
  }

  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "Hammasi" },
    ...deadlineTypes.map((t) => ({ value: t, label: deadlineTypeLabels[t] })),
  ]

  return (
    <div className="space-y-8">
      <div role="group" aria-label="Turi boʻyicha filtr" className="flex flex-wrap gap-2">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={cn(
              "focus-visible:ring-ring rounded-full border px-3.5 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none",
              filter === value
                ? "border-primary bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {upcoming.length === 0 ? (
        <div className="text-muted-foreground flex items-center gap-3 rounded-xl border border-dashed p-6">
          <CalendarClock className="size-5 shrink-0" aria-hidden />
          Yaqinlashayotgan muddatlar yoʻq.
        </div>
      ) : (
        Array.from(months).map(([key, group]) => (
          <section key={key} aria-labelledby={`m-${key}`} className="space-y-3">
            <h2 id={`m-${key}`} className="text-lg font-semibold">
              {group.label}
            </h2>
            <ul className="space-y-3">
              {group.items.map((d) => (
                <DeadlineRow key={d.id} deadline={d} now={now} />
              ))}
            </ul>
          </section>
        ))
      )}

      {past.length > 0 && (
        <details className="group">
          <summary className="text-muted-foreground hover:text-foreground cursor-pointer text-sm">
            Oʻtib ketgan muddatlar ({past.length})
          </summary>
          <ul className="mt-3 space-y-3">
            {past.map((d) => (
              <DeadlineRow key={d.id} deadline={d} now={now} />
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}
