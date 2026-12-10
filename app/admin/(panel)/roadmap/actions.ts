"use server"

import { dbError, revalidatePublic, validationError } from "@/lib/actions/helpers"
import type { ActionResult } from "@/lib/actions/result"
import { requireAdmin } from "@/lib/auth/admin"
import { sanitizeRichHtml } from "@/lib/sanitize"
import { createClient } from "@/lib/supabase/server"
import {
  nodeResourceSchema,
  nodeSchema,
  reorderSchema,
  trackSchema,
} from "@/lib/validation/roadmap"

export async function saveTrack(input: unknown): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = trackSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, ...values } = parsed.data
  if (id && values.parent_id === id) {
    return { ok: false, error: "Yoʻnalish oʻzining ichiga joylashtirilmaydi." }
  }

  const supabase = await createClient()
  if (values.parent_id) {
    const { data: parent } = await supabase
      .from("tracks")
      .select("parent_id")
      .eq("id", values.parent_id)
      .maybeSingle()
    if (!parent || parent.parent_id) {
      return { ok: false, error: "Ichki yoʻnalishni faqat asosiy yoʻnalish ichiga joylash mumkin." }
    }
  }

  const query = id
    ? supabase.from("tracks").update(values).eq("id", id)
    : supabase.from("tracks").insert(values)
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteTrack(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("tracks").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}

export async function saveNode(input: unknown): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = nodeSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, ...rest } = parsed.data
  const supabase = await createClient()

  if (rest.parent_id) {
    const { data: parent } = await supabase
      .from("roadmap_nodes")
      .select("parent_id, track_id")
      .eq("id", rest.parent_id)
      .maybeSingle()
    if (!parent || parent.parent_id || parent.track_id !== rest.track_id) {
      return { ok: false, error: "Quyi mavzu faqat asosiy mavzu ostiga qoʻshiladi." }
    }
  }

  const values = { ...rest, description: sanitizeRichHtml(rest.description) }
  let query
  if (id) {
    // parent_id and track_id are not changed through this path; moving is done by drag & drop.
    const { track_id: _track, parent_id: _parent, ...editable } = values
    void _track
    void _parent
    query = supabase.from("roadmap_nodes").update(editable).eq("id", id)
  } else {
    const { count } = await supabase
      .from("roadmap_nodes")
      .select("id", { count: "exact", head: true })
      .eq("track_id", rest.track_id)
    query = supabase.from("roadmap_nodes").insert({ ...values, sort_order: (count ?? 0) + 1 })
  }
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteNode(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("roadmap_nodes").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}

/** Persists drag & drop: new order and parent for every node of one track. */
export async function reorderNodes(trackId: string, input: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = reorderSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const parentOf = new Map(parsed.data.map((item) => [item.id, item.parent_id]))
  for (const item of parsed.data) {
    if (
      item.parent_id &&
      (!parentOf.has(item.parent_id) || parentOf.get(item.parent_id) !== null)
    ) {
      return { ok: false, error: "Daraxt faqat ikki darajali boʻlishi mumkin." }
    }
  }

  const supabase = await createClient()
  const results = await Promise.all(
    parsed.data.map((item) =>
      supabase
        .from("roadmap_nodes")
        .update({ parent_id: item.parent_id, sort_order: item.sort_order })
        .eq("id", item.id)
        .eq("track_id", trackId),
    ),
  )
  const failed = results.find((r) => r.error)
  if (failed?.error) return dbError(failed.error)

  revalidatePublic()
  return { ok: true, data: undefined }
}

export async function saveNodeResource(
  nodeId: string,
  input: unknown,
): Promise<ActionResult<{ id: string }>> {
  await requireAdmin()
  const parsed = nodeResourceSchema.safeParse(input)
  if (!parsed.success) return validationError(parsed.error)

  const { id, ...rest } = parsed.data
  const supabase = await createClient()
  let query
  if (id) {
    query = supabase.from("node_resources").update(rest).eq("id", id).eq("node_id", nodeId)
  } else {
    const { count } = await supabase
      .from("node_resources")
      .select("id", { count: "exact", head: true })
      .eq("node_id", nodeId)
    query = supabase
      .from("node_resources")
      .insert({ ...rest, node_id: nodeId, sort_order: (count ?? 0) + 1 })
  }
  const { data, error } = await query.select("id").single()
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: { id: data.id } }
}

export async function deleteNodeResource(id: string): Promise<ActionResult> {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("node_resources").delete().eq("id", id)
  if (error) return dbError(error)

  revalidatePublic()
  return { ok: true, data: undefined }
}
