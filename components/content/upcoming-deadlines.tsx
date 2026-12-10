"use client"

import { CalendarClock } from "lucide-react"
import Link from "next/link"

import { Skeleton } from "@/components/ui/skeleton"
import { formatCountdown, formatDateTime } from "@/lib/format"
import type { DeadlineItem } from "@/lib/data/public"
import { deadlineTypeLabels } from "@/lib/validation/content"
import { cn } from "@/lib/utils"
import { useNow } from "./use-now"

export function UpcomingDeadlines({
  deadlines,
  limit = 4,
}: {
  deadlines: DeadlineItem[]
  limit?: number
}) {
  const now = useNow()

  if (now === null) {
    return (
      <div className="space-y-3" aria-hidden>
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-16 rounded-xl" />
        ))}
      </div>
    )
  }

  const upcoming = deadlines.filter((d) => new Date(d.date).getTime() > now).slice(0, limit)

  if (upcoming.length === 0) {
    return (
      <div className="text-muted-foreground flex items-center gap-3 rounded-xl border border-dashed p-5 text-sm">
        <CalendarClock className="size-5 shrink-0" aria-hidden />
        Yaqin orada muddatlar yoʻq.
      </div>
    )
  }

  return (
    <ul className="space-y-3">
      {upcoming.map((deadline) => {
        const countdown = formatCountdown(deadline.date, now)
        return (
          <li key={deadline.id}>
            <Link
              href="/taqvim"
              className="bg-card hover:border-primary/40 focus-visible:ring-ring flex items-center gap-4 rounded-xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{deadline.title}</p>
                <p className="text-muted-foreground truncate text-sm">
                  {formatDateTime(deadline.date)} ·{" "}
                  {deadlineTypeLabels[deadline.type as keyof typeof deadlineTypeLabels] ??
                    deadline.type}
                </p>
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
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
