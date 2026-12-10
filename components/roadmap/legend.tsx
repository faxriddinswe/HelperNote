import { NODE_TYPE_LABELS, type NodeKind } from "@/lib/roadmap/node-types"
import { NodeTypeBadge } from "./node-type-badge"

export function Legend() {
  return (
    <ul aria-label="Belgilar izohi" className="flex flex-wrap gap-2">
      {(Object.keys(NODE_TYPE_LABELS) as NodeKind[]).map((kind) => (
        <li key={kind}>
          <NodeTypeBadge kind={kind} />
        </li>
      ))}
    </ul>
  )
}
