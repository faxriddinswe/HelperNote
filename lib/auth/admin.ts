import "server-only"

import { redirect } from "next/navigation"
import { cache } from "react"

import { serverEnv } from "@/lib/env.server"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

export interface AdminSession {
  id: string
  email: string
}

/**
 * Returns the signed-in user if (and only if) they are an admin.
 * Admin status comes from the `admins` table via the `is_admin()` RPC, the same
 * check RLS uses, so the UI and the database can never disagree.
 */
export const getAdmin = cache(async (): Promise<AdminSession | null> => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user?.email) return null

  const { data: isAdmin } = await supabase.rpc("is_admin")
  return isAdmin === true ? { id: user.id, email: user.email } : null
})

/** For layouts, pages and Server Actions: redirects unless the caller is an admin. */
export async function requireAdmin(): Promise<AdminSession> {
  const admin = await getAdmin()
  if (admin) return admin

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  redirect(user ? "/admin/denied" : "/admin/login")
}

/**
 * Seeds the `admins` table from ADMIN_EMAILS for a freshly signed-in user.
 * Only emails listed in the environment variable are ever inserted.
 */
export async function syncEnvAdmin(email: string | undefined) {
  const normalized = email?.trim().toLowerCase()
  if (!normalized || !serverEnv.adminEmails.includes(normalized)) return

  await createAdminClient()
    .from("admins")
    .upsert({ email: normalized }, { onConflict: "email", ignoreDuplicates: true })
}
