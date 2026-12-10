"use client"

import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type NodeProps,
  type Node,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { Check, Maximize } from "lucide-react"
import { useMemo, useState } from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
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
          kind === "topic" &&
            "border-primary bg-primary text-primary-foreground hover:bg-primary/90 text-base",
          kind === "subtopic" && "bg-card hover:border-primary/50",
          kind === "recommended" &&
            "border-success/50 bg-success-soft text-success-text hover:border-success",
          kind === "optional" &&
            "bg-card text-muted-foreground hover:border-primary/50 border-dashed",
        )}
      >
        {kind === "recommended" && <Check className="size-4 shrink-0" aria-hidden />}
        <span className="line-clamp-2">{node.title}</span>
      </button>
    </>
  )
}

const nodeTypes = { roadmap: RoadmapNodeView }

function Canvas({ nodes: treeNodes }: { nodes: RoadmapTreeNode[] }) {
  const { resolvedTheme } = useTheme()
  const { fitView } = useReactFlow()
  const [selected, setSelected] = useState<RoadmapTreeNode | null>(null)
  const graph = useMemo(() => buildRoadmapGraph(treeNodes), [treeNodes])

  return (
    <>
      <div className="bg-card relative h-[70dvh] min-h-[420px] overflow-hidden rounded-2xl border">
        <ReactFlow
          nodes={graph.nodes}
          edges={graph.edges}
          nodeTypes={nodeTypes}
          className={resolvedTheme === "dark" ? "dark" : undefined}
          fitView
          fitViewOptions={{ padding: 0.15, maxZoom: 1 }}
          minZoom={0.2}
          maxZoom={1.6}
          nodesDraggable={false}
          nodesConnectable={false}
          edgesFocusable={false}
          elementsSelectable
          proOptions={{ hideAttribution: true }}
          onNodeClick={(_, node) => setSelected((node.data as RoadmapNodeData).node)}
          aria-label="Roadmap diagrammasi"
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
          <Controls showInteractive={false} showFitView={false} />
        </ReactFlow>
        <Button
          variant="outline"
          size="sm"
          className="bg-background absolute top-3 right-3"
          onClick={() => fitView({ padding: 0.15, maxZoom: 1, duration: 300 })}
        >
          <Maximize className="size-4" aria-hidden />
          Markazga
        </Button>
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
