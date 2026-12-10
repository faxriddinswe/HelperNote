"use server"

import { requireAdmin } from "@/lib/auth/admin"
import { dbError, revalidatePublic, validationError } from "@/lib/actions/helpers"
import type { ActionResult } from "@/lib/actions/result"
import { sanitizeRichHtml } from "@/lib/sanitize"
import { resourceSchema, subjectSchema } from "@/lib/validation/content"
import { createClient } from "@/lib/supabase/server"

export async function saveSubject(input: unknown): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = subjectSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, ...rest } = parsed.data
  const values = {
    ...rest,
    description: sanitizeRichHtml(rest.description),
    exam_format: sanitizeRichHtml(rest.exam_format),
    key_topics: sanitizeRichHtml(rest.key_topics),
    tips: sanitizeRichHtml(rest.tips),
  }

  const supabase = await createClient()
  const query = id
    ? supabase.from("subjects").update(values).eq("id", id)
    : supabase.from("subjects").insert(values)
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteSubject(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("subjects").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}

export async function saveSubjectResource(
  subjectId: string,
  input: unknown,
): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = resourceSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, ...rest } = parsed.data
  const supabase = await createClient()
  const query = id
    ? supabase.from("subject_resources").update(rest).eq("id", id).eq("subject_id", subjectId)
    : supabase.from("subject_resources").insert({ ...rest, subject_id: subjectId })
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteSubjectResource(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("subject_resources").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}
