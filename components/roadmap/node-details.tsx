import { RichContent } from "@/components/content/rich-content"
import { ResourceList } from "@/components/content/resource-list"
import type { RoadmapTreeNode } from "@/lib/data/public"
import { NODE_TYPE_LABELS, type NodeKind } from "@/lib/roadmap/node-types"
import { NodeTypeBadge } from "./node-type-badge"

/** Body shared by the diagram's side sheet and the mobile list. */
export function NodeDetails({ node }: { node: RoadmapTreeNode }) {
  return (
    <div className="space-y-6">
      <NodeTypeBadge kind={node.node_type as NodeKind} />
      {node.description.trim() ? (
        <RichContent html={node.description} />
      ) : (
        <p className="text-muted-foreground text-sm">Bu mavzu uchun tavsif hali qoʻshilmagan.</p>
      )}
      {node.resources.length > 0 && (
        <section aria-label="Resurslar" className="space-y-3">
          <h3 className="font-medium">Resurslar</h3>
          <ResourceList resources={node.resources} />
        </section>
      )}
    </div>
  )
}

export { NODE_TYPE_LABELS }
