"use client"

import { LayoutList, Workflow } from "lucide-react"
import dynamic from "next/dynamic"
import { useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import type { RoadmapTreeNode } from "@/lib/data/public"
import { cn } from "@/lib/utils"
import { Legend } from "./legend"
import { RoadmapList } from "./roadmap-list"

const RoadmapDiagram = dynamic(() => import("./roadmap-diagram").then((m) => m.RoadmapDiagram), {
  ssr: false,
  loading: () => <Skeleton className="h-[70dvh] min-h-[420px] rounded-2xl" />,
})

type View = "auto" | "diagram" | "list"

/** "auto" = list on small screens, diagram from md up; the toggle overrides it. */
export function RoadmapView({ nodes }: { nodes: RoadmapTreeNode[] }) {
  const [view, setView] = useState<View>("auto")

  const options = [
    { value: "diagram" as const, label: "Diagramma", icon: Workflow },
    { value: "list" as const, label: "Roʻyxat", icon: LayoutList },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Legend />
        <div role="group" aria-label="Koʻrinish" className="inline-flex rounded-lg border p-0.5">
          {options.map(({ value, label, icon: Icon }) => {
            const active = view === value || (view === "auto" && value === "diagram")
            return (
              <button
                key={value}
                type="button"
                aria-pressed={view === value}
                onClick={() => setView(value)}
                className={cn(
                  "focus-visible:ring-ring inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none",
                  value === "diagram" && view === "auto" && "max-md:text-muted-foreground",
                  value === "list" &&
                    view === "auto" &&
                    "max-md:bg-primary max-md:text-primary-foreground md:text-muted-foreground",
                  active && view !== "auto" && "bg-primary text-primary-foreground",
                  value === "diagram" &&
                    view === "auto" &&
                    "md:bg-primary md:text-primary-foreground",
                  !active && view !== "auto" && "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div className={cn(view === "list" ? "block" : view === "diagram" ? "hidden" : "md:hidden")}>
        <RoadmapList nodes={nodes} />
      </div>
      {view !== "list" && (
        <div className={cn(view === "auto" && "max-md:hidden")}>
          <RoadmapDiagram key={view} nodes={nodes} />
        </div>
      )}
    </div>
  )
}
