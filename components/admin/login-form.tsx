"use client"

import { useActionState } from "react"

import { signIn, type SignInState } from "@/app/admin/actions"
import { SubmitButton } from "@/components/admin/submit-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const initialState: SignInState = {}

export function LoginForm() {
  const [state, action] = useActionState(signIn, initialState)

  return (
    <form action={action} className="space-y-4">
      {state.message && (
        <p role="alert" className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm">
          {state.message}
        </p>
      )}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="username" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Parol</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      <SubmitButton className="w-full" size="lg">
        Kirish
      </SubmitButton>
    </form>
  )
}
