import { Skeleton } from "@/components/ui/skeleton"

/** Generic skeleton shown while an admin page streams in (used by every loading.tsx). */
export function PanelLoading() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Yuklanmoqda">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-14 rounded-xl" />
        ))}
      </div>
    </div>
  )
}
