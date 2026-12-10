import { Check, CircleDashed, Circle, Layers } from "lucide-react"

import { NODE_TYPE_LABELS, type NodeKind } from "@/lib/roadmap/node-types"
import { cn } from "@/lib/utils"

const STYLES: Record<NodeKind, { icon: typeof Circle; className: string }> = {
  topic: { icon: Layers, className: "bg-primary-soft text-primary-text" },
  subtopic: { icon: Circle, className: "bg-muted text-muted-foreground" },
  recommended: { icon: Check, className: "bg-success-soft text-success-text" },
  optional: { icon: CircleDashed, className: "border border-dashed text-muted-foreground" },
}

export function NodeTypeBadge({ kind }: { kind: NodeKind }) {
  const { icon: Icon, className } = STYLES[kind] ?? STYLES.subtopic
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden />
      {NODE_TYPE_LABELS[kind] ?? kind}
    </span>
  )
}
