"use client"

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical, Pencil, Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { useOptimistic, useState, useTransition } from "react"
import { toast } from "sonner"

import { deleteNode, reorderNodes } from "@/app/admin/(panel)/roadmap/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { NodeTypeBadge } from "@/components/roadmap/node-type-badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { NodeEditor, type EditableNode, type EditTarget } from "./node-editor"

function Row({
  node,
  nested,
  onEdit,
  children,
}: {
  node: EditableNode
  nested?: boolean
  onEdit: () => void
  children?: React.ReactNode
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: node.id,
  })

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn("space-y-2", isDragging && "relative z-10 opacity-70")}
    >
      <div
        className={cn(
          "bg-card flex items-center gap-2 rounded-xl border p-2",
          node.node_type === "optional" && "border-dashed",
        )}
      >
        <button
          type="button"
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring cursor-grab touch-none rounded p-1.5 focus-visible:ring-2 focus-visible:outline-none"
          aria-label={`Koʻchirish: ${node.title}. Bo'sh joy tugmasi bilan oling, strelkalar bilan siljiting.`}
          {...attributes}
          {...listeners}
        >
          <GripVertical className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="min-w-0 flex-1 text-left focus-visible:outline-none"
        >
          <span className={cn("block truncate", nested ? "text-sm" : "font-medium")}>
            {node.title}
          </span>
        </button>
        <span className="hidden sm:block">
          <NodeTypeBadge kind={node.node_type} />
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onEdit}
          aria-label={`Tahrirlash: ${node.title}`}
        >
          <Pencil className="size-4" aria-hidden />
        </Button>
        <DeleteButton
          action={deleteNode}
          id={node.id}
          itemName={nested ? node.title : `${node.title} (quyi mavzulari bilan)`}
          iconOnly
        />
      </div>
      {children}
    </li>
  )
}

/** Orders = topics by sort_order, then each topic's subtopics. */
function flatten(nodes: EditableNode[]) {
  const topics = nodes
    .filter((n) => n.parent_id === null)
    .sort((a, b) => a.sort_order - b.sort_order)
  return topics.map((topic) => ({
    topic,
    subs: nodes.filter((n) => n.parent_id === topic.id).sort((a, b) => a.sort_order - b.sort_order),
  }))
}

export function TreeEditor({ trackId, nodes }: { trackId: string; nodes: EditableNode[] }) {
  const router = useRouter()
  const [, startTransition] = useTransition()
  const [optimisticNodes, setOptimistic] = useOptimistic(
    nodes,
    (_state, next: EditableNode[]) => next,
  )
  const [target, setTarget] = useState<EditTarget | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const groups = flatten(optimisticNodes)

  function commit(groupsNext: { topic: EditableNode; subs: EditableNode[] }[]) {
    const next: EditableNode[] = groupsNext.flatMap(({ topic, subs }, ti) => [
      { ...topic, parent_id: null, sort_order: ti + 1 },
      ...subs.map((s, si) => ({ ...s, parent_id: topic.id, sort_order: si + 1 })),
    ])
    startTransition(async () => {
      setOptimistic(next)
      const result = await reorderNodes(
        trackId,
        next.map(({ id, parent_id, sort_order }) => ({ id, parent_id, sort_order })),
      )
      if (!result.ok) toast.error(result.error)
      router.refresh()
    })
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return
    const activeId = String(active.id)
    const overId = String(over.id)
    const activeNode = optimisticNodes.find((n) => n.id === activeId)
    const overNode = optimisticNodes.find((n) => n.id === overId)
    if (!activeNode || !overNode) return

    if (activeNode.parent_id === null) {
      // A topic moves only among topics.
      if (overNode.parent_id !== null) return
      const from = groups.findIndex((g) => g.topic.id === activeId)
      const to = groups.findIndex((g) => g.topic.id === overId)
      commit(arrayMove(groups, from, to))
      return
    }

    // A subtopic: reorder within its topic, or move under another topic.
    const targetTopicId = overNode.parent_id ?? overNode.id
    const withoutActive = groups.map((g) => ({
      ...g,
      subs: g.subs.filter((s) => s.id !== activeId),
    }))
    commit(
      withoutActive.map((g) => {
        if (g.topic.id !== targetTopicId) return g
        const index =
          overNode.parent_id === null ? g.subs.length : g.subs.findIndex((s) => s.id === overId)
        const subs = [...g.subs]
        subs.splice(index < 0 ? subs.length : index, 0, activeNode)
        return { ...g, subs }
      }),
    )
  }

  const sheetTitle = target?.mode === "edit" ? target.node.title : "Yangi mavzu"

  return (
    <section aria-labelledby="tree-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="tree-heading" className="text-xl font-semibold">
            Mavzular daraxti
          </h2>
          <p className="text-muted-foreground text-sm">
            Tartibni sudrab oʻzgartiring. Quyi mavzuni boshqa asosiy mavzu ustiga tashlab koʻchirish
            mumkin.
          </p>
        </div>
        <Button onClick={() => setTarget({ mode: "new", parentId: null })}>
          <Plus className="size-4" aria-hidden />
          Asosiy mavzu
        </Button>
      </div>

      {groups.length === 0 ? (
        <p className="text-muted-foreground rounded-xl border border-dashed p-8 text-center text-sm">
          Hali mavzu yoʻq. Birinchi asosiy mavzuni qoʻshing.
        </p>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext
            items={groups.map((g) => g.topic.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="space-y-3">
              {groups.map(({ topic, subs }) => (
                <Row
                  key={topic.id}
                  node={topic}
                  onEdit={() => setTarget({ mode: "edit", node: topic })}
                >
                  <SortableContext
                    items={subs.map((s) => s.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <ul className="ml-6 space-y-2 border-l pl-4">
                      {subs.map((sub) => (
                        <Row
                          key={sub.id}
                          node={sub}
                          nested
                          onEdit={() => setTarget({ mode: "edit", node: sub })}
                        />
                      ))}
                      <li>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setTarget({ mode: "new", parentId: topic.id })}
                        >
                          <Plus className="size-4" aria-hidden />
                          Quyi mavzu
                        </Button>
                      </li>
                    </ul>
                  </SortableContext>
                </Row>
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      )}

      <Sheet open={target !== null} onOpenChange={(open) => !open && setTarget(null)}>
        <SheetContent className="w-full overflow-y-auto p-6 sm:max-w-xl">
          <SheetHeader className="p-0">
            <SheetTitle>{sheetTitle}</SheetTitle>
            <SheetDescription className="sr-only">Mavzuni tahrirlash</SheetDescription>
          </SheetHeader>
          {target && (
            <NodeEditor
              key={target.mode === "edit" ? target.node.id : `new-${target.parentId}`}
              trackId={trackId}
              target={target}
              onSaved={() => setTarget(null)}
            />
          )}
        </SheetContent>
      </Sheet>
    </section>
  )
}
