"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { z } from "zod"

import { serverEnv } from "@/lib/env.server"
import { siteConfig } from "@/lib/site"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

export interface MagicLinkState {
  status: "idle" | "sent" | "error"
  message?: string
}

const emailSchema = z.string().trim().toLowerCase().pipe(z.email())

async function isAllowedEmail(email: string) {
  if (serverEnv.adminEmails.includes(email)) return true
  const { data } = await createAdminClient()
    .from("admins")
    .select("email")
    .eq("email", email)
    .maybeSingle()
  return data !== null
}

async function getOrigin() {
  const headerList = await headers()
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host")
  if (!host) return siteConfig.url
  const proto =
    headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https")
  return `${proto}://${host}`
}

/**
 * Emails a one-time sign-in link, but only to allowlisted admin emails.
 * The reply is identical for allowed and unknown emails so the allowlist can't be probed.
 */
export async function sendMagicLink(
  _prev: MagicLinkState,
  formData: FormData,
): Promise<MagicLinkState> {
  const parsed = emailSchema.safeParse(formData.get("email"))
  if (!parsed.success) {
    return { status: "error", message: "Email manzilni toʻgʻri kiriting." }
  }
  const email = parsed.data

  if (await isAllowedEmail(email)) {
    const supabase = await createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${await getOrigin()}/auth/callback` },
    })
    if (error) {
      return {
        status: "error",
        message:
          error.status === 429
            ? "Juda koʻp urinish. Birozdan soʻng qayta urinib koʻring."
            : "Havolani yuborib boʻlmadi. Keyinroq urinib koʻring.",
      }
    }
  }

  return { status: "sent" }
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/admin/login")
}
