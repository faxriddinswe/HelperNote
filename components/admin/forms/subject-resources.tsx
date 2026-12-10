"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { deleteSubjectResource, saveSubjectResource } from "@/app/admin/(panel)/fanlar/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { Field } from "@/components/admin/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { applyResult } from "@/lib/forms/apply-result"
import { resourceTypeLabels, resourceTypes } from "@/lib/validation/common"
import { resourceSchema } from "@/lib/validation/content"
import type { z } from "zod"

type ResourceInput = z.input<typeof resourceSchema>
type ResourceValues = z.output<typeof resourceSchema>

export interface ResourceRowData {
  id: string
  title: string
  url: string
  type: ResourceValues["type"]
  note: string
  sort_order: number
}

function ResourceRow({
  subjectId,
  resource,
  onDone,
}: {
  subjectId: string
  resource?: ResourceRowData
  onDone?: () => void
}) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const form = useForm<ResourceInput, unknown, ResourceValues>({
    resolver: zodResolver(resourceSchema),
    defaultValues: resource ?? { title: "", url: "", type: "website", note: "", sort_order: 0 },
  })
  const { errors } = form.formState

  function onSubmit(values: ResourceValues) {
    startTransition(async () => {
      const result = await saveSubjectResource(subjectId, { ...values, id: resource?.id })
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
      className="bg-card space-y-4 rounded-xl border p-4"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Nomi"
          htmlFor={`title-${resource?.id ?? "new"}`}
          error={errors.title?.message}
        >
          <Input id={`title-${resource?.id ?? "new"}`} {...form.register("title")} />
        </Field>
        <Field label="Havola" htmlFor={`url-${resource?.id ?? "new"}`} error={errors.url?.message}>
          <Input
            id={`url-${resource?.id ?? "new"}`}
            placeholder="https://..."
            {...form.register("url")}
          />
        </Field>
        <Field label="Turi" htmlFor={`type-${resource?.id ?? "new"}`} error={errors.type?.message}>
          <Controller
            control={form.control}
            name="type"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id={`type-${resource?.id ?? "new"}`} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {resourceTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {resourceTypeLabels[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field
          label="Tartib"
          htmlFor={`sort-${resource?.id ?? "new"}`}
          error={errors.sort_order?.message}
        >
          <Input
            id={`sort-${resource?.id ?? "new"}`}
            type="number"
            min={0}
            {...form.register("sort_order")}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field
            label="Izoh (ixtiyoriy)"
            htmlFor={`note-${resource?.id ?? "new"}`}
            error={errors.note?.message}
          >
            <Input id={`note-${resource?.id ?? "new"}`} {...form.register("note")} />
          </Field>
        </div>
      </div>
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
            <DeleteButton
              action={deleteSubjectResource}
              id={resource.id}
              itemName={resource.title}
            />
          </div>
        )}
      </div>
    </form>
  )
}

export function SubjectResources({
  subjectId,
  resources,
}: {
  subjectId: string
  resources: ResourceRowData[]
}) {
  const [adding, setAdding] = useState(false)

  return (
    <section aria-labelledby="resources-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 id="resources-heading" className="text-xl font-semibold">
          Resurslar
        </h2>
        {!adding && (
          <Button size="sm" variant="outline" onClick={() => setAdding(true)}>
            <Plus className="size-4" aria-hidden />
            Resurs qoʻshish
          </Button>
        )}
      </div>
      {adding && <ResourceRow subjectId={subjectId} onDone={() => setAdding(false)} />}
      {resources.length === 0 && !adding && (
        <p className="text-muted-foreground text-sm">Hali resurs qoʻshilmagan.</p>
      )}
      {resources.map((resource) => (
        <ResourceRow key={resource.id} subjectId={subjectId} resource={resource} />
      ))}
    </section>
  )
}
