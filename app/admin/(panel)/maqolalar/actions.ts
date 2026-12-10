"use server"

import { requireAdmin } from "@/lib/auth/admin"
import { dbError, revalidatePublic, validationError } from "@/lib/actions/helpers"
import type { ActionResult } from "@/lib/actions/result"
import { sanitizeRichHtml } from "@/lib/sanitize"
import { articleSchema } from "@/lib/validation/content"
import { createClient } from "@/lib/supabase/server"
import type { Json } from "@/types/database"

export async function saveArticle(input: unknown): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = articleSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, content, content_html, cover_image_url, ...rest } = parsed.data
  const values = {
    ...rest,
    content: content as NonNullable<Json>,
    content_html: sanitizeRichHtml(content_html),
    cover_image_url: cover_image_url || null,
  }

  const supabase = await createClient()
  const query = id
    ? supabase.from("articles").update(values).eq("id", id)
    : supabase.from("articles").insert(values)
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteArticle(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("articles").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}
