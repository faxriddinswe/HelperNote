"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { deleteSubject, saveSubject } from "@/app/admin/(panel)/fanlar/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { Field } from "@/components/admin/field"
import { FormFooter } from "@/components/admin/form-footer"
import { RichTextEditor } from "@/components/editor/rich-text-editor"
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
import { applyResult } from "@/lib/forms/apply-result"
import { useAutoSlug } from "@/lib/forms/use-auto-slug"
import { subjectSchema, type SubjectInput, type SubjectValues } from "@/lib/validation/content"

export interface SubjectFormInitial {
  id: string
  name: string
  slug: string
  semester: number
  credits: number | null
  description: string
  exam_format: string
  key_topics: string
  tips: string
  is_published: boolean
  sort_order: number
}

const RICH_FIELDS = [
  { name: "description", label: "Fan haqida", placeholder: "Fan nima haqida?" },
  { name: "exam_format", label: "Imtihon formati", placeholder: "Imtihon qanday oʻtadi?" },
  {
    name: "key_topics",
    label: "Asosiy mavzular",
    placeholder: "Qaysi mavzularga eʼtibor berish kerak?",
  },
  { name: "tips", label: "Maslahatlar", placeholder: "Oʻqish va topshirish boʻyicha maslahatlar" },
] as const

export function SubjectForm({ initial }: { initial?: SubjectFormInitial }) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const isEdit = Boolean(initial)

  const form = useForm<SubjectInput, unknown, SubjectValues>({
    resolver: zodResolver(subjectSchema),
    defaultValues: initial
      ? { ...initial, credits: initial.credits ?? "" }
      : {
          name: "",
          slug: "",
          semester: 1,
          credits: "",
          description: "",
          exam_format: "",
          key_topics: "",
          tips: "",
          is_published: false,
          sort_order: 0,
        },
  })
  useAutoSlug(form, "name", "slug", isEdit)
  const { errors } = form.formState

  function onSubmit(values: SubjectValues) {
    startTransition(async () => {
      const result = await saveSubject({
        ...values,
        id: initial?.id,
        credits: values.credits ?? "",
      })
      if (!applyResult(result, form.setError)) return
      toast.success("Saqlandi")
      if (isEdit) {
        router.refresh()
      } else {
        router.push(`/admin/fanlar/${result.data.id}`)
      }
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" noValidate>
      <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Fan nomi" htmlFor="name" error={errors.name?.message}>
            <Input id="name" {...form.register("name")} />
          </Field>
        </div>
        <Field label="Slug (havola)" htmlFor="slug" error={errors.slug?.message}>
          <Input id="slug" {...form.register("slug")} />
        </Field>
        <Field label="Semestr" htmlFor="semester" error={errors.semester?.message}>
          <Controller
            control={form.control}
            name="semester"
            render={({ field }) => (
              <Select
                value={String(field.value)}
                onValueChange={(value) => field.onChange(Number(value))}
              >
                <SelectTrigger id="semester" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1-semestr</SelectItem>
                  <SelectItem value="2">2-semestr</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field label="Kredit (ixtiyoriy)" htmlFor="credits" error={errors.credits?.message}>
          <Input id="credits" type="number" step="0.5" min={0} {...form.register("credits")} />
        </Field>
        <Field label="Tartib raqami" htmlFor="sort_order" error={errors.sort_order?.message}>
          <Input id="sort_order" type="number" min={0} {...form.register("sort_order")} />
        </Field>
        <div className="bg-card flex items-center justify-between rounded-xl border p-4 sm:col-span-2">
          <div>
            <Label htmlFor="is_published">Eʼlon qilish</Label>
            <p className="text-muted-foreground text-xs">
              Oʻchiq boʻlsa, talabalar bu fanni koʻrmaydi.
            </p>
          </div>
          <Controller
            control={form.control}
            name="is_published"
            render={({ field }) => (
              <Switch id="is_published" checked={field.value} onCheckedChange={field.onChange} />
            )}
          />
        </div>
      </div>

      <div className="max-w-3xl space-y-6">
        {RICH_FIELDS.map(({ name, label, placeholder }) => (
          <div key={name} className="space-y-2">
            <Label>{label}</Label>
            <RichTextEditor
              ariaLabel={label}
              placeholder={placeholder}
              minHeight="10rem"
              initialContent={initial?.[name] ?? ""}
              onChange={({ html }) =>
                form.setValue(name, html === "<p></p>" ? "" : html, { shouldDirty: true })
              }
            />
          </div>
        ))}
      </div>

      <FormFooter
        saving={saving}
        cancelHref="/admin/fanlar"
        extra={
          initial && (
            <DeleteButton
              action={deleteSubject}
              id={initial.id}
              itemName={initial.name}
              redirectTo="/admin/fanlar"
            />
          )
        }
      />
    </form>
  )
}
