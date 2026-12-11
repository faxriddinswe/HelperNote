import { Check, CircleDashed, Circle, Layers } from "lucide-react"

import { NODE_TYPE_LABELS, type NodeKind } from "@/lib/roadmap/node-types"
import { cn } from "@/lib/utils"

const STYLES: Record<NodeKind, { icon: typeof Circle; className: string }> = {
  topic: { icon: Layers, className: "border border-black bg-[#ffff00] text-black" },
  subtopic: { icon: Circle, className: "border border-black bg-[#ffe599] text-black" },
  recommended: {
    icon: Check,
    className: "border border-black bg-[#ffe599] text-black [&>svg]:text-[#8a4fff]",
  },
  optional: {
    icon: CircleDashed,
    className: "border border-dashed border-black bg-[#ffe599] text-black",
  },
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
