"use server"

import { requireAdmin } from "@/lib/auth/admin"
import { dbError, revalidatePublic, validationError } from "@/lib/actions/helpers"
import type { ActionResult } from "@/lib/actions/result"
import { sectionSchema } from "@/lib/validation/content"
import { createClient } from "@/lib/supabase/server"

export async function saveSection(input: unknown): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = sectionSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, ...values } = parsed.data
  const supabase = await createClient()
  const query = id
    ? supabase.from("sections").update(values).eq("id", id)
    : supabase.from("sections").insert(values)
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteSection(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("sections").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}
