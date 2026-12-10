"use server"

import { requireAdmin } from "@/lib/auth/admin"
import { dbError, revalidatePublic, validationError } from "@/lib/actions/helpers"
import type { ActionResult } from "@/lib/actions/result"
import { settingsSchema } from "@/lib/validation/content"
import { createClient } from "@/lib/supabase/server"

export async function saveSettings(input: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = settingsSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const supabase = await createClient()
  const { error } = await supabase.from("settings").upsert(
    Object.entries(parsed.data).map(([key, value]) => ({ key, value })),
    { onConflict: "key" },
  )
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}
