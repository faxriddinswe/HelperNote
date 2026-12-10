"use server"

import { requireAdmin } from "@/lib/auth/admin"
import { dbError, revalidatePublic, validationError } from "@/lib/actions/helpers"
import type { ActionResult } from "@/lib/actions/result"
import { tashkentLocalToIso } from "@/lib/datetime"
import { deadlineSchema } from "@/lib/validation/content"
import { createClient } from "@/lib/supabase/server"

export async function saveDeadline(input: unknown): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = deadlineSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, date, ...rest } = parsed.data
  const values = { ...rest, date: tashkentLocalToIso(date) }

  const supabase = await createClient()
  const query = id
    ? supabase.from("deadlines").update(values).eq("id", id)
    : supabase.from("deadlines").insert(values)
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteDeadline(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("deadlines").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}
