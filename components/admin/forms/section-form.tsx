"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { deleteSection, saveSection } from "@/app/admin/(panel)/bolimlar/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { Field } from "@/components/admin/field"
import { FormFooter } from "@/components/admin/form-footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { applyResult } from "@/lib/forms/apply-result"
import { useAutoSlug } from "@/lib/forms/use-auto-slug"
import { sectionSchema, type SectionInput, type SectionValues } from "@/lib/validation/content"

const ICON_SUGGESTIONS = [
  "compass",
  "pen-line",
  "clipboard-check",
  "award",
  "lightbulb",
  "book-open",
  "graduation-cap",
  "calendar-days",
  "rocket",
  "target",
]

export function SectionForm({ initial }: { initial?: SectionValues & { id: string } }) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const isEdit = Boolean(initial)

  const form = useForm<SectionInput, unknown, SectionValues>({
    resolver: zodResolver(sectionSchema),
    defaultValues: initial ?? {
      title: "",
      slug: "",
      description: "",
      icon: "book-open",
      sort_order: 0,
    },
  })
  useAutoSlug(form, "title", "slug", isEdit)
  const { errors } = form.formState

  function onSubmit(values: SectionValues) {
    startTransition(async () => {
      const result = await saveSection({ ...values, id: initial?.id })
      if (!applyResult(result, form.setError)) return
      toast.success("Saqlandi")
      router.push("/admin/bolimlar")
      router.refresh()
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-6" noValidate>
      <Field label="Sarlavha" htmlFor="title" error={errors.title?.message}>
        <Input id="title" {...form.register("title")} />
      </Field>
      <Field
        label="Slug (havola)"
        htmlFor="slug"
        error={errors.slug?.message}
        hint={
          isEdit
            ? "Mavjud boʻlimning slugini oʻzgartirsangiz, eski havolalar ishlamay qoladi."
            : "Sarlavhadan avtomatik yaratiladi, xohlasangiz oʻzgartiring."
        }
      >
        <Input id="slug" {...form.register("slug")} />
      </Field>
      <Field label="Tavsif" htmlFor="description" error={errors.description?.message}>
        <Textarea id="description" rows={3} {...form.register("description")} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Ikonka (lucide nomi)"
          htmlFor="icon"
          error={errors.icon?.message}
          hint="Masalan: compass, award, lightbulb"
        >
          <Input id="icon" list="icon-suggestions" {...form.register("icon")} />
          <datalist id="icon-suggestions">
            {ICON_SUGGESTIONS.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </Field>
        <Field
          label="Tartib raqami"
          htmlFor="sort_order"
          error={errors.sort_order?.message}
          hint="Kichigi birinchi chiqadi."
        >
          <Input id="sort_order" type="number" min={0} {...form.register("sort_order")} />
        </Field>
      </div>
      <FormFooter
        saving={saving}
        cancelHref="/admin/bolimlar"
        extra={
          initial && (
            <DeleteButton
              action={deleteSection}
              id={initial.id}
              itemName={initial.title}
              redirectTo="/admin/bolimlar"
            />
          )
        }
      />
    </form>
  )
}
