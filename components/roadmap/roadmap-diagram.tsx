"use client"

import {
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  type NodeProps,
  type Node,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { Check } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { useTheme } from "next-themes"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { RoadmapTreeNode } from "@/lib/data/public"
import { buildRoadmapGraph, type RoadmapNodeData } from "@/lib/roadmap/layout"
import { cn } from "@/lib/utils"
import { NodeDetails } from "./node-details"

type FlowNode = Node<RoadmapNodeData, "roadmap">

const HANDLE = "!size-1 !border-0 !bg-transparent !opacity-0"

function RoadmapNodeView({ data }: NodeProps<FlowNode>) {
  const { node } = data
  const kind = node.node_type
  return (
    <>
      <Handle id="top" type="target" position={Position.Top} className={HANDLE} />
      <Handle id="left" type="target" position={Position.Left} className={HANDLE} />
      <Handle id="right" type="target" position={Position.Right} className={HANDLE} />
      <Handle id="bottom" type="source" position={Position.Bottom} className={HANDLE} />
      <Handle id="leftSource" type="source" position={Position.Left} className={HANDLE} />
      <Handle id="rightSource" type="source" position={Position.Right} className={HANDLE} />
      <button
        type="button"
        className={cn(
          "shadow-soft focus-visible:ring-ring flex size-full items-center justify-center gap-2 rounded-xl border px-4 text-center text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
          kind === "topic" && "border-black bg-[#ffff00] text-base text-black hover:bg-[#f2f200]",
          kind !== "topic" && "border-black bg-[#ffe599] text-black hover:bg-[#ffd966]",
          kind === "optional" && "border-dashed",
        )}
      >
        {kind === "recommended" && (
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#8a4fff] text-white">
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
        )}
        <span className="line-clamp-2">{node.title}</span>
      </button>
    </>
  )
}

const nodeTypes = { roadmap: RoadmapNodeView }

function Canvas({ nodes: treeNodes }: { nodes: RoadmapTreeNode[] }) {
  const { resolvedTheme } = useTheme()
  const container = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<RoadmapTreeNode | null>(null)
  const graph = useMemo(() => buildRoadmapGraph(treeNodes), [treeNodes])

  const [view, setView] = useState<{ zoom: number; x: number; y: number; height: number } | null>(
    null,
  )

  /** Scale the diagram to the page width and make it as tall as its content, so the page itself scrolls. */
  useEffect(() => {
    const el = container.current
    if (!el || graph.nodes.length === 0) return
    const minX = Math.min(...graph.nodes.map((n) => n.position.x))
    const maxX = Math.max(...graph.nodes.map((n) => n.position.x + (n.width ?? 0)))
    const minY = Math.min(...graph.nodes.map((n) => n.position.y))
    const maxY = Math.max(...graph.nodes.map((n) => n.position.y + (n.height ?? 0)))
    const fit = () => {
      const zoom = Math.min(1.35, (el.clientWidth - 16) / (maxX - minX))
      setView({
        zoom,
        x: (el.clientWidth - (minX + maxX) * zoom) / 2,
        y: 8 - minY * zoom,
        height: (maxY - minY) * zoom + 16,
      })
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [graph])

  return (
    <>
      <div ref={container} className="relative w-full" style={{ height: view?.height ?? 600 }}>
        {view && (
          <ReactFlow
            nodes={graph.nodes}
            edges={graph.edges}
            nodeTypes={nodeTypes}
            className={resolvedTheme === "dark" ? "dark" : undefined}
            viewport={{ x: view.x, y: view.y, zoom: view.zoom }}
            onViewportChange={() => {}}
            panOnDrag={false}
            panOnScroll={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            nodesDraggable={false}
            nodesConnectable={false}
            edgesFocusable={false}
            elementsSelectable
            proOptions={{ hideAttribution: true }}
            onNodeClick={(_, node) => setSelected((node.data as RoadmapNodeData).node)}
            aria-label="Roadmap diagrammasi"
          />
        )}
      </div>

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent className="w-full overflow-y-auto p-6 sm:max-w-md">
          {selected && (
            <>
              <SheetHeader className="p-0">
                <SheetTitle className="text-xl">{selected.title}</SheetTitle>
                <SheetDescription className="sr-only">Mavzu tavsifi va resurslari</SheetDescription>
              </SheetHeader>
              <NodeDetails node={selected} />
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}

export function RoadmapDiagram({ nodes }: { nodes: RoadmapTreeNode[] }) {
  return (
    <ReactFlowProvider>
      <Canvas nodes={nodes} />
    </ReactFlowProvider>
  )
}
