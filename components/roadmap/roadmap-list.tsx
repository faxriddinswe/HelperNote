import { ChevronDown } from "lucide-react"

import type { RoadmapTreeNode } from "@/lib/data/public"
import type { NodeKind } from "@/lib/roadmap/node-types"
import { cn } from "@/lib/utils"
import { NodeDetails } from "./node-details"
import { NodeTypeBadge } from "./node-type-badge"

function Item({
  node,
  nested,
  topic,
}: {
  node: RoadmapTreeNode
  nested?: boolean
  topic?: boolean
}) {
  return (
    <details
      className={cn(
        "group bg-card rounded-xl border",
        node.node_type === "optional" && "border-dashed",
      )}
    >
      <summary className="focus-visible:ring-ring flex cursor-pointer list-none items-center justify-between gap-3 p-4 focus-visible:ring-2 focus-visible:outline-none">
        <span className="min-w-0 space-y-1">
          <span className={cn("block font-medium", topic && "text-base font-semibold")}>
            {node.title}
          </span>
          {!topic && <NodeTypeBadge kind={node.node_type as NodeKind} />}
        </span>
        <ChevronDown
          className="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="border-t p-4">
        <NodeDetails node={node} />
      </div>
    </details>
  )
}

/** Accessible accordion version of the roadmap: the default on small screens. */
export function RoadmapList({ nodes }: { nodes: RoadmapTreeNode[] }) {
  const topics = nodes.filter((n) => n.parent_id === null)

  return (
    <ol className="space-y-6">
      {topics.map((topic, index) => {
        const subs = nodes.filter((n) => n.parent_id === topic.id)
        return (
          <li key={topic.id} className="flex gap-3">
            <span
              aria-hidden
              className="bg-primary text-primary-foreground mt-3.5 flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-medium"
            >
              {index + 1}
            </span>
            <div className="min-w-0 flex-1 space-y-2">
              <Item node={topic} topic />
              {subs.length > 0 && (
                <div className="ml-2 space-y-2 border-l pl-4">
                  {subs.map((sub) => (
                    <Item key={sub.id} node={sub} nested />
                  ))}
                </div>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
