"use server"

import { redirect } from "next/navigation"
import { z } from "zod"

import { syncEnvAdmin } from "@/lib/auth/admin"
import { createClient } from "@/lib/supabase/server"

export interface SignInState {
  message?: string
}

const signInSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1),
})

const GENERIC_ERROR = "Email yoki parol notoʻgʻri."

/** Email + password sign-in. Only emails listed in `admins` get past this action. */
export async function signIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })
  if (!parsed.success) return { message: GENERIC_ERROR }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)
  if (error) {
    return {
      message:
        error.status === 429
          ? "Juda koʻp urinish. Birozdan soʻng qayta urinib koʻring."
          : GENERIC_ERROR,
    }
  }

  await syncEnvAdmin(parsed.data.email)
  const { data: isAdmin } = await supabase.rpc("is_admin")
  if (isAdmin !== true) {
    // Valid Supabase user but not an admin: never keep that session around.
    await supabase.auth.signOut()
    return { message: GENERIC_ERROR }
  }

  redirect("/admin")
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/admin/login")
}
