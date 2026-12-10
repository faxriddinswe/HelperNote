"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { deleteTrack, saveTrack } from "@/app/admin/(panel)/roadmap/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { Field } from "@/components/admin/field"
import { FormFooter } from "@/components/admin/form-footer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { applyResult } from "@/lib/forms/apply-result"
import { useAutoSlug } from "@/lib/forms/use-auto-slug"
import { ICON_NAMES } from "@/lib/icons"
import { trackSchema, type TrackInput, type TrackValues } from "@/lib/validation/roadmap"

const NO_PARENT = "none"

export function TrackForm({
  initial,
  parents,
}: {
  initial?: TrackValues & { id: string }
  /** Top-level tracks the new track may be nested under. */
  parents: { id: string; title: string }[]
}) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const isEdit = Boolean(initial)

  const form = useForm<TrackInput, unknown, TrackValues>({
    resolver: zodResolver(trackSchema),
    defaultValues: initial
      ? { ...initial, parent_id: initial.parent_id ?? "" }
      : {
          title: "",
          slug: "",
          description: "",
          icon: "map",
          parent_id: "",
          sort_order: 0,
          is_published: false,
        },
  })
  const { errors } = form.formState
  useAutoSlug(form, "title", "slug", isEdit)

  function onSubmit(values: TrackValues) {
    startTransition(async () => {
      const result = await saveTrack({
        ...values,
        id: initial?.id,
        parent_id: values.parent_id ?? "",
      })
      if (!applyResult(result, form.setError)) return
      toast.success("Saqlandi")
      if (isEdit) router.refresh()
      else router.push(`/admin/roadmap/${result.data.id}`)
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Nomi" htmlFor="title" error={errors.title?.message}>
          <Input id="title" {...form.register("title")} />
        </Field>
        <Field
          label="Slug"
          htmlFor="slug"
          error={errors.slug?.message}
          hint="Havola: /roadmap/slug"
        >
          <Input id="slug" {...form.register("slug")} />
        </Field>
      </div>
      <Field label="Tavsif" htmlFor="description" error={errors.description?.message}>
        <Textarea id="description" rows={3} {...form.register("description")} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Ikonka" htmlFor="icon" error={errors.icon?.message}>
          <Input id="icon" list="track-icons" {...form.register("icon")} />
          <datalist id="track-icons">
            {ICON_NAMES.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </Field>
        <Field label="Ota yoʻnalish" htmlFor="parent_id" error={errors.parent_id?.message}>
          <Controller
            control={form.control}
            name="parent_id"
            render={({ field }) => (
              <Select
                value={field.value || NO_PARENT}
                onValueChange={(value) => field.onChange(value === NO_PARENT ? "" : value)}
              >
                <SelectTrigger id="parent_id" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_PARENT}>Asosiy yoʻnalish</SelectItem>
                  {parents
                    .filter((p) => p.id !== initial?.id)
                    .map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.title}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field label="Tartib raqami" htmlFor="sort_order" error={errors.sort_order?.message}>
          <Input id="sort_order" type="number" min={0} {...form.register("sort_order")} />
        </Field>
      </div>
      <Controller
        control={form.control}
        name="is_published"
        render={({ field }) => (
          <div className="flex items-center gap-3">
            <Switch id="is_published" checked={field.value} onCheckedChange={field.onChange} />
            <Label htmlFor="is_published">Eʼlon qilingan (saytda koʻrinadi)</Label>
          </div>
        )}
      />
      <FormFooter
        saving={saving}
        cancelHref="/admin/roadmap"
        extra={
          initial && (
            <DeleteButton
              action={deleteTrack}
              id={initial.id}
              itemName={`${initial.title} (barcha mavzulari bilan)`}
              redirectTo="/admin/roadmap"
            />
          )
        }
      />
    </form>
  )
}
