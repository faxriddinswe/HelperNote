"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { deleteDeadline, saveDeadline } from "@/app/admin/(panel)/deadline/actions"
import { DeleteButton } from "@/components/admin/delete-button"
import { Field } from "@/components/admin/field"
import { FormFooter } from "@/components/admin/form-footer"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { applyResult } from "@/lib/forms/apply-result"
import {
  deadlineSchema,
  deadlineTypeLabels,
  deadlineTypes,
  type DeadlineInput,
  type DeadlineValues,
} from "@/lib/validation/content"

const NO_SUBJECT = "none"

export interface DeadlineFormInitial {
  id: string
  title: string
  description: string
  /** `YYYY-MM-DDTHH:mm` in the admin's local time zone, as <input type="datetime-local"> expects. */
  date: string
  type: DeadlineValues["type"]
  subject_id: string | null
}

export function DeadlineForm({
  initial,
  subjects,
}: {
  initial?: DeadlineFormInitial
  subjects: { id: string; name: string }[]
}) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()

  const form = useForm<DeadlineInput, unknown, DeadlineValues>({
    resolver: zodResolver(deadlineSchema),
    defaultValues: initial
      ? { ...initial, subject_id: initial.subject_id ?? "" }
      : { title: "", description: "", date: "", type: "assignment", subject_id: "" },
  })
  const { errors } = form.formState

  function onSubmit(values: DeadlineValues) {
    startTransition(async () => {
      const result = await saveDeadline({
        ...values,
        id: initial?.id,
        subject_id: values.subject_id ?? "",
      })
      if (!applyResult(result, form.setError)) return
      toast.success("Saqlandi")
      router.push("/admin/deadline")
      router.refresh()
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-6" noValidate>
      <Field label="Sarlavha" htmlFor="title" error={errors.title?.message}>
        <Input id="title" {...form.register("title")} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Sana va vaqt" htmlFor="date" error={errors.date?.message}>
          <Input id="date" type="datetime-local" {...form.register("date")} />
        </Field>
        <Field label="Turi" htmlFor="type" error={errors.type?.message}>
          <Controller
            control={form.control}
            name="type"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="type" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {deadlineTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {deadlineTypeLabels[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>
      <Field label="Fan (ixtiyoriy)" htmlFor="subject_id" error={errors.subject_id?.message}>
        <Controller
          control={form.control}
          name="subject_id"
          render={({ field }) => (
            <Select
              value={field.value || NO_SUBJECT}
              onValueChange={(value) => field.onChange(value === NO_SUBJECT ? "" : value)}
            >
              <SelectTrigger id="subject_id" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_SUBJECT}>Fan biriktirilmagan</SelectItem>
                {subjects.map((subject) => (
                  <SelectItem key={subject.id} value={subject.id}>
                    {subject.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </Field>
      <Field label="Tavsif" htmlFor="description" error={errors.description?.message}>
        <Textarea id="description" rows={4} {...form.register("description")} />
      </Field>
      <FormFooter
        saving={saving}
        cancelHref="/admin/deadline"
        extra={
          initial && (
            <DeleteButton
              action={deleteDeadline}
              id={initial.id}
              itemName={initial.title}
              redirectTo="/admin/deadline"
            />
          )
        }
      />
    </form>
  )
}
