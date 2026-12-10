"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { saveSettings } from "@/app/admin/(panel)/sozlamalar/actions"
import { Field } from "@/components/admin/field"
import { FormFooter } from "@/components/admin/form-footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { applyResult } from "@/lib/forms/apply-result"
import { settingsSchema, type SettingsInput } from "@/lib/validation/content"

export function SettingsForm({ initial }: { initial: SettingsInput }) {
  const router = useRouter()
  const [saving, startTransition] = useTransition()
  const form = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: initial,
  })
  const { errors } = form.formState

  function onSubmit(values: SettingsInput) {
    startTransition(async () => {
      const result = await saveSettings(values)
      if (!applyResult(result, form.setError)) return
      toast.success("Sozlamalar saqlandi")
      router.refresh()
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-6" noValidate>
      <Field
        label="Telegram guruh havolasi"
        htmlFor="telegram_group_url"
        error={errors.telegram_group_url?.message}
        hint="Saytdagi barcha Telegram tugmalari shu manzilga olib boradi."
      >
        <Input
          id="telegram_group_url"
          placeholder="https://t.me/..."
          {...form.register("telegram_group_url")}
        />
      </Field>
      <Field
        label="Sayt tavsifi"
        htmlFor="site_description"
        error={errors.site_description?.message}
        hint="Qidiruv tizimlarida koʻrinadi."
      >
        <Textarea id="site_description" rows={3} {...form.register("site_description")} />
      </Field>
      <FormFooter saving={saving} cancelHref="/admin" />
    </form>
  )
}
