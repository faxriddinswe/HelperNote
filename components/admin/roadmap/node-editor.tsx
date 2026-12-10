"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { deleteNodeResource, saveNode, saveNodeResource } from "@/app/admin/(panel)/roadmap/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { Field } from "@/components/admin/field"
import { RichTextEditor } from "@/components/editor/rich-text-editor"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { applyResult } from "@/lib/forms/apply-result"
import { NODE_TYPE_LABELS } from "@/lib/roadmap/node-types"
import { resourceTypeLabels, resourceTypes } from "@/lib/validation/common"
import {
  nodeResourceSchema,
  nodeSchema,
  nodeTypes,
  type NodeInput,
  type NodeResourceInput,
  type NodeResourceValues,
  type NodeValues,
} from "@/lib/validation/roadmap"

export interface EditableNode {
  id: string
  parent_id: string | null
  title: string
  description: string
  node_type: NodeValues["node_type"]
  sort_order: number
  resources: { id: string; title: string; url: string; type: NodeResourceValues["type"] }[]
}

export type EditTarget =
  { mode: "new"; parentId: string | null } | { mode: "edit"; node: EditableNode }

function ResourceRow({
  nodeId,
  resource,
  onDone,
}: {
  nodeId: string
  resource?: EditableNode["resources"][number]
  onDone?: () => void
}) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const uid = resource?.id ?? "new"
  const form = useForm<NodeResourceInput, unknown, NodeResourceValues>({
    resolver: zodResolver(nodeResourceSchema),
    defaultValues: resource ?? { title: "", url: "", type: "website" },
  })
  const { errors } = form.formState

  function onSubmit(values: NodeResourceValues) {
    startTransition(async () => {
      const result = await saveNodeResource(nodeId, { ...values, id: resource?.id })
      if (!applyResult(result, form.setError)) return
      toast.success("Resurs saqlandi")
      if (!resource) form.reset()
      onDone?.()
      router.refresh()
    })
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-3 rounded-xl border p-3"
      noValidate
    >
      <Field label="Nomi" htmlFor={`rt-${uid}`} error={errors.title?.message}>
        <Input id={`rt-${uid}`} {...form.register("title")} />
      </Field>
      <Field label="Havola" htmlFor={`ru-${uid}`} error={errors.url?.message}>
        <Input id={`ru-${uid}`} placeholder="https://..." {...form.register("url")} />
      </Field>
      <Field label="Turi" htmlFor={`ry-${uid}`}>
        <Controller
          control={form.control}
          name="type"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id={`ry-${uid}`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {resourceTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {resourceTypeLabels[t]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </Field>
      <div className="flex items-center gap-2">
        <Button type="submit" size="sm" disabled={saving}>
          {resource ? "Saqlash" : "Qoʻshish"}
        </Button>
        {!resource && onDone && (
          <Button type="button" size="sm" variant="ghost" onClick={onDone}>
            Bekor qilish
          </Button>
        )}
        {resource && (
          <div className="ml-auto">
            <DeleteButton action={deleteNodeResource} id={resource.id} itemName={resource.title} />
          </div>
        )}
      </div>
    </form>
  )
}

/** Form for one node (create or edit) shown inside the admin side sheet. */
export function NodeEditor({
  trackId,
  target,
  onSaved,
}: {
  trackId: string
  target: EditTarget
  /** Called with the saved node id; for a new node the parent switches the sheet to edit mode. */
  onSaved: (id: string) => void
}) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const [addingResource, setAddingResource] = useState(false)
  const node = target.mode === "edit" ? target.node : null

  const form = useForm<NodeInput, unknown, NodeValues>({
    resolver: zodResolver(nodeSchema),
    defaultValues: {
      track_id: trackId,
      parent_id: node ? node.parent_id : target.mode === "new" ? target.parentId : null,
      title: node?.title ?? "",
      description: node?.description ?? "",
      node_type:
        node?.node_type ?? (target.mode === "new" && target.parentId ? "subtopic" : "topic"),
    },
  })
  const { errors } = form.formState

  function onSubmit(values: NodeValues) {
    startTransition(async () => {
      const result = await saveNode({ ...values, id: node?.id })
      if (!applyResult(result, form.setError)) return
      toast.success("Saqlandi")
      router.refresh()
      onSaved(result.data.id)
    })
  }

  return (
    <div className="space-y-8">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Field label="Sarlavha" htmlFor="node-title" error={errors.title?.message}>
          <Input id="node-title" {...form.register("title")} />
        </Field>
        <Field label="Turi" htmlFor="node-type" error={errors.node_type?.message}>
          <Controller
            control={form.control}
            name="node_type"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="node-type" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {nodeTypes.map((t) => (
                    <SelectItem key={t} value={t}>
                      {NODE_TYPE_LABELS[t]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <div className="space-y-2">
          <Label>Tavsif</Label>
          <RichTextEditor
            ariaLabel="Tavsif"
            minHeight="10rem"
            initialContent={node?.description ?? ""}
            onChange={({ html }) =>
              form.setValue("description", html === "<p></p>" ? "" : html, { shouldDirty: true })
            }
          />
        </div>
        <Button type="submit" disabled={saving}>
          {saving && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Saqlash
        </Button>
      </form>

      {node ? (
        <section aria-label="Resurslar" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Resurslar</h3>
            {!addingResource && (
              <Button size="sm" variant="outline" onClick={() => setAddingResource(true)}>
                <Plus className="size-4" aria-hidden />
                Qoʻshish
              </Button>
            )}
          </div>
          {addingResource && (
            <ResourceRow nodeId={node.id} onDone={() => setAddingResource(false)} />
          )}
          {node.resources.length === 0 && !addingResource && (
            <p className="text-muted-foreground text-sm">Hali resurs yoʻq.</p>
          )}
          {node.resources.map((r) => (
            <ResourceRow key={r.id} nodeId={node.id} resource={r} />
          ))}
        </section>
      ) : (
        <p className="text-muted-foreground text-sm">
          Resurs qoʻshish uchun avval mavzuni saqlang.
        </p>
      )}
    </div>
  )
}
