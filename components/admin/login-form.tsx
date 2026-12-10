"use client"

import { MailCheck } from "lucide-react"
import { useActionState } from "react"

import { sendMagicLink, type MagicLinkState } from "@/app/admin/actions"
import { SubmitButton } from "@/components/admin/submit-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const initialState: MagicLinkState = { status: "idle" }

export function LoginForm() {
  const [state, action] = useActionState(sendMagicLink, initialState)

  if (state.status === "sent") {
    return (
      <div role="status" className="space-y-3 text-center">
        <div className="bg-success-soft text-success-text mx-auto flex size-10 items-center justify-center rounded-full">
          <MailCheck className="size-5" aria-hidden />
        </div>
        <p className="font-medium">Emailingizni tekshiring</p>
        <p className="text-muted-foreground text-sm">
          Agar bu email ruxsat etilgan boʻlsa, kirish havolasi yuborildi. Havolani shu brauzerda
          oching. Xat kelmasa, spam papkasini ham koʻring.
        </p>
      </div>
    )
  }

  return (
    <form action={action} className="space-y-4">
      {state.status === "error" && (
        <p role="alert" className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm">
          {state.message}
        </p>
      )}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="siz@example.com"
          required
        />
      </div>
      <SubmitButton className="w-full" size="lg">
        Kirish havolasini yuborish
      </SubmitButton>
    </form>
  )
}
