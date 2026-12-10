"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import type { JSONContent } from "@tiptap/core"
import { ImagePlus, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useRef, useState, useTransition } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"

import { deleteArticle, saveArticle } from "@/app/admin/(panel)/maqolalar/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { Field } from "@/components/admin/field"
import { FormFooter } from "@/components/admin/form-footer"
import { uploadImage } from "@/components/editor/upload-image"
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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { applyResult } from "@/lib/forms/apply-result"
import { useAutoSlug } from "@/lib/forms/use-auto-slug"
import { articleSchema, type ArticleInput, type ArticleValues } from "@/lib/validation/content"

const EMPTY_DOC: Record<string, unknown> = { type: "doc", content: [] }

export interface ArticleFormInitial {
  id: string
  section_id: string
  title: string
  slug: string
  excerpt: string
  cover_image_url: string | null
  content: Record<string, unknown>
  content_html: string
  is_published: boolean
  sort_order: number
}

export function ArticleForm({
  initial,
  sections,
  defaultSectionId,
}: {
  initial?: ArticleFormInitial
  sections: { id: string; title: string }[]
  defaultSectionId?: string
}) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const [uploadingCover, setUploadingCover] = useState(false)
  const coverInput = useRef<HTMLInputElement>(null)
  const isEdit = Boolean(initial)

  const form = useForm<ArticleInput, unknown, ArticleValues>({
    resolver: zodResolver(articleSchema),
    defaultValues: initial
      ? { ...initial, cover_image_url: initial.cover_image_url ?? "" }
      : {
          section_id: defaultSectionId ?? sections[0]?.id ?? "",
          title: "",
          slug: "",
          excerpt: "",
          cover_image_url: "",
          content: EMPTY_DOC,
          content_html: "",
          is_published: false,
          sort_order: 0,
        },
  })
  useAutoSlug(form, "title", "slug", isEdit)
  const { errors } = form.formState
  const cover = useWatch({ control: form.control, name: "cover_image_url" })

  async function onCoverChosen(file: File | undefined) {
    if (!file) return
    setUploadingCover(true)
    try {
      form.setValue("cover_image_url", await uploadImage(file), {
        shouldDirty: true,
        shouldValidate: true,
      })
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Rasmni yuklab boʻlmadi.")
    } finally {
      setUploadingCover(false)
    }
  }

  function onSubmit(values: ArticleValues) {
    startTransition(async () => {
      const result = await saveArticle({ ...values, id: initial?.id })
      if (!applyResult(result, form.setError)) return
      toast.success(values.is_published ? "Saqlandi va eʼlon qilindi" : "Qoralama saqlandi")
      router.push("/admin/maqolalar")
      router.refresh()
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-6">
          <Field label="Sarlavha" htmlFor="title" error={errors.title?.message}>
            <Input id="title" {...form.register("title")} />
          </Field>
          <div className="space-y-2">
            <Label>Matn</Label>
            <RichTextEditor
              ariaLabel="Maqola matni"
              initialContent={(initial?.content ?? EMPTY_DOC) as JSONContent}
              placeholder="Maqola matnini shu yerga yozing. Rasmni sudrab tashlashingiz mumkin."
              onChange={({ json, html }) => {
                form.setValue("content", json as Record<string, unknown>, { shouldDirty: true })
                form.setValue("content_html", html, { shouldDirty: true })
              }}
            />
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
          <div className="bg-card flex items-center justify-between rounded-xl border p-4">
            <div>
              <Label htmlFor="is_published">Eʼlon qilish</Label>
              <p className="text-muted-foreground text-xs">Oʻchiq boʻlsa, faqat qoralama.</p>
            </div>
            <Controller
              control={form.control}
              name="is_published"
              render={({ field }) => (
                <Switch id="is_published" checked={field.value} onCheckedChange={field.onChange} />
              )}
            />
          </div>

          <Field label="Boʻlim" htmlFor="section_id" error={errors.section_id?.message}>
            <Controller
              control={form.control}
              name="section_id"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="section_id" className="w-full">
                    <SelectValue placeholder="Tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    {sections.map((section) => (
                      <SelectItem key={section.id} value={section.id}>
                        {section.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>

          <Field
            label="Slug (havola)"
            htmlFor="slug"
            error={errors.slug?.message}
            hint={
              isEdit
                ? "Oʻzgartirsangiz, eski havola ishlamaydi."
                : "Sarlavhadan avtomatik yaratiladi."
            }
          >
            <Input id="slug" {...form.register("slug")} />
          </Field>

          <Field
            label="Qisqacha tavsif"
            htmlFor="excerpt"
            error={errors.excerpt?.message}
            hint="Roʻyxatlarda va qidiruvda koʻrinadi."
          >
            <Textarea id="excerpt" rows={3} {...form.register("excerpt")} />
          </Field>

          <Field
            label="Muqova rasmi"
            htmlFor="cover_image_url"
            error={errors.cover_image_url?.message}
          >
            <div className="space-y-2">
              {cover && (
                // Admin-side preview of an arbitrary uploaded URL: next/image is not needed here.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={cover}
                  alt="Muqova rasmi koʻrinishi"
                  className="aspect-video w-full rounded-lg border object-cover"
                />
              )}
              <Input
                id="cover_image_url"
                placeholder="https://..."
                {...form.register("cover_image_url")}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={uploadingCover}
                onClick={() => coverInput.current?.click()}
              >
                {uploadingCover ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <ImagePlus className="size-4" aria-hidden />
                )}
                Rasm yuklash
              </Button>
              <input
                ref={coverInput}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                className="sr-only"
                tabIndex={-1}
                aria-hidden
                onChange={(event) => {
                  void onCoverChosen(event.target.files?.[0])
                  event.target.value = ""
                }}
              />
            </div>
          </Field>

          <Field label="Tartib raqami" htmlFor="sort_order" error={errors.sort_order?.message}>
            <Input id="sort_order" type="number" min={0} {...form.register("sort_order")} />
          </Field>
        </aside>
      </div>

      <FormFooter
        saving={saving}
        cancelHref="/admin/maqolalar"
        extra={
          initial && (
            <DeleteButton
              action={deleteArticle}
              id={initial.id}
              itemName={initial.title}
              redirectTo="/admin/maqolalar"
            />
          )
        }
      />
    </form>
  )
}
