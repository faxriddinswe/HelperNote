import { z } from "zod"

import { SLUG_PATTERN } from "@/lib/slug"

export const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug kiritilishi shart")
  .max(80, "Slug 80 belgidan oshmasligi kerak")
  .regex(SLUG_PATTERN, "Faqat kichik lotin harflari, raqamlar va chiziqcha (-)")

export const titleSchema = (label = "Nomi") =>
  z.string().trim().min(1, `${label} kiritilishi shart`).max(200, "Juda uzun")

export const sortOrderSchema = z.coerce.number().int("Butun son kiriting").min(0).max(100000)

/** http(s) URLs only: rejects javascript:, data:, etc. */
export const httpUrlSchema = z
  .string()
  .trim()
  .refine((value) => {
    try {
      const { protocol } = new URL(value)
      return protocol === "https:" || protocol === "http:"
    } catch {
      return false
    }
  }, "Toʻgʻri havola kiriting (https://...)")

export const optionalHttpUrlSchema = z.union([z.literal(""), httpUrlSchema])

export const resourceTypes = ["book", "video", "course", "website", "article", "other"] as const
export type ResourceKind = (typeof resourceTypes)[number]

export const resourceTypeLabels: Record<ResourceKind, string> = {
  book: "Kitob",
  video: "Video",
  course: "Kurs",
  website: "Veb-sayt",
  article: "Maqola",
  other: "Boshqa",
}
