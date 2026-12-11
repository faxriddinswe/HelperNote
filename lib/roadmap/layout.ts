import dagre from "@dagrejs/dagre"
import type { Edge, Node } from "@xyflow/react"

import type { RoadmapTreeNode } from "@/lib/data/public"

export const TOPIC_SIZE = { width: 260, height: 56 }
export const SUB_SIZE = { width: 230, height: 44 }
const SUB_GAP = 12
const SIDE_GAP = 70

export interface RoadmapNodeData extends Record<string, unknown> {
  node: RoadmapTreeNode
}

export interface RoadmapGraph {
  nodes: Node<RoadmapNodeData>[]
  edges: Edge[]
}

/**
 * Auto layout, so coordinates are never entered by hand.
 *
 * Topics form a vertical spine laid out by dagre. Each topic's subtopics are stacked
 * beside it (alternating right/left); that stack's height is fed to dagre as the topic's
 * block height so neighbouring topics never overlap.
 */
export function buildRoadmapGraph(all: RoadmapTreeNode[]): RoadmapGraph {
  const topics = all.filter((n) => n.parent_id === null)
  const childrenOf = (id: string) => all.filter((n) => n.parent_id === id)

  const g = new dagre.graphlib.Graph()
  g.setGraph({ rankdir: "TB", nodesep: 40, ranksep: 56, marginx: 0, marginy: 0 })
  g.setDefaultEdgeLabel(() => ({}))

  const blocks = new Map<string, { subs: RoadmapTreeNode[]; blockHeight: number }>()
  topics.forEach((topic, index) => {
    const subs = childrenOf(topic.id)
    // Alternate sides, but keep each side's stack to roughly half the subtopics.
    const stackHeight = Math.max(subs.length, 0) * (SUB_SIZE.height + SUB_GAP) - SUB_GAP
    const sideHeight = subs.length > 0 ? Math.ceil(stackHeight / 2 + SUB_GAP) : 0
    const blockHeight = Math.max(TOPIC_SIZE.height, sideHeight)
    blocks.set(topic.id, { subs, blockHeight })
    g.setNode(topic.id, { width: TOPIC_SIZE.width, height: blockHeight })
    if (index > 0) g.setEdge(topics[index - 1].id, topic.id)
  })
  dagre.layout(g)

  const nodes: Node<RoadmapNodeData>[] = []
  const edges: Edge[] = []

  topics.forEach((topic, index) => {
    const pos = g.node(topic.id)
    const { subs } = blocks.get(topic.id)!
    nodes.push({
      id: topic.id,
      type: "roadmap",
      position: { x: pos.x - TOPIC_SIZE.width / 2, y: pos.y - TOPIC_SIZE.height / 2 },
      data: { node: topic },
      width: TOPIC_SIZE.width,
      height: TOPIC_SIZE.height,
    })
    if (index > 0) {
      edges.push({
        id: `spine-${topics[index - 1].id}-${topic.id}`,
        source: topics[index - 1].id,
        target: topic.id,
        sourceHandle: "bottom",
        targetHandle: "top",
        type: "straight",
        className: "roadmap-edge-spine",
      })
    }

    // Distribute subtopics alternately: even -> right, odd -> left.
    const sides: Record<"right" | "left", RoadmapTreeNode[]> = { right: [], left: [] }
    subs.forEach((sub, i) => sides[i % 2 === 0 ? "right" : "left"].push(sub))

    for (const side of ["right", "left"] as const) {
      const list = sides[side]
      const total = list.length * (SUB_SIZE.height + SUB_GAP) - SUB_GAP
      list.forEach((sub, i) => {
        const y = pos.y - total / 2 + i * (SUB_SIZE.height + SUB_GAP)
        const x =
          side === "right"
            ? pos.x + TOPIC_SIZE.width / 2 + SIDE_GAP
            : pos.x - TOPIC_SIZE.width / 2 - SIDE_GAP - SUB_SIZE.width
        nodes.push({
          id: sub.id,
          type: "roadmap",
          position: { x, y },
          data: { node: sub },
          width: SUB_SIZE.width,
          height: SUB_SIZE.height,
        })
        edges.push({
          id: `branch-${topic.id}-${sub.id}`,
          source: topic.id,
          target: sub.id,
          sourceHandle: side === "right" ? "rightSource" : "leftSource",
          targetHandle: side === "right" ? "left" : "right",
          type: "smoothstep",
          className: `roadmap-edge-branch ${sub.node_type === "optional" ? "roadmap-edge-optional" : ""}`,
        })
      })
    }
  })

  return { nodes, edges }
}
