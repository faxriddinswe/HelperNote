import "server-only"

import type { PostgrestError } from "@supabase/supabase-js"
import { revalidatePath, updateTag } from "next/cache"
import type { z } from "zod"

import type { ActionResult } from "./result"

export function validationError(error: z.ZodError): ActionResult<never> {
  const fieldErrors: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join(".")
    if (key && !(key in fieldErrors)) fieldErrors[key] = issue.message
  }
  return { ok: false, error: "Maydonlarni tekshiring.", fieldErrors }
}

export function dbError(error: PostgrestError): ActionResult<never> {
  if (error.code === "23505") {
    return {
      ok: false,
      error: "Bu slug allaqachon band.",
      fieldErrors: { slug: "Bu slug allaqachon band" },
    }
  }
  if (error.code === "42501") {
    return { ok: false, error: "Ruxsat yoʻq. Admin sifatida kirganingizni tekshiring." }
  }
  return { ok: false, error: "Saqlashda xatolik yuz berdi. Qaytadan urinib koʻring." }
}

/** Refreshes every public page after a content change. */
export function revalidatePublic() {
  updateTag("content") // read-your-own-writes for cached public data
  revalidatePath("/", "layout")
}
