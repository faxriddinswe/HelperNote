import { z } from "zod"

import {
  optionalHttpUrlSchema,
  httpUrlSchema,
  resourceTypes,
  slugSchema,
  sortOrderSchema,
  titleSchema,
} from "./common"

const idSchema = z.string().uuid().optional()

export const sectionSchema = z.object({
  id: idSchema,
  title: titleSchema("Sarlavha"),
  slug: slugSchema,
  description: z.string().trim().max(500, "500 belgidan oshmasin"),
  icon: z.string().trim().min(1, "Ikonka nomini kiriting").max(60),
  sort_order: sortOrderSchema,
})
export type SectionInput = z.input<typeof sectionSchema>
export type SectionValues = z.output<typeof sectionSchema>

export const articleSchema = z.object({
  id: idSchema,
  section_id: z.string().uuid("Boʻlimni tanlang"),
  title: titleSchema("Sarlavha"),
  slug: slugSchema,
  excerpt: z.string().trim().max(400, "400 belgidan oshmasin"),
  cover_image_url: optionalHttpUrlSchema,
  content: z.record(z.string(), z.unknown()),
  content_html: z.string(),
  is_published: z.boolean(),
  sort_order: sortOrderSchema,
})
export type ArticleInput = z.input<typeof articleSchema>
export type ArticleValues = z.output<typeof articleSchema>

export const subjectSchema = z.object({
  id: idSchema,
  name: titleSchema("Fan nomi"),
  slug: slugSchema,
  semester: z.coerce.number().int().min(1).max(2),
  credits: z
    .union([z.literal(""), z.coerce.number().min(0).max(99)])
    .transform((v) => (v === "" ? null : v)),
  description: z.string(),
  exam_format: z.string(),
  key_topics: z.string(),
  tips: z.string(),
  is_published: z.boolean(),
  sort_order: sortOrderSchema,
})
export type SubjectInput = z.input<typeof subjectSchema>
export type SubjectValues = z.output<typeof subjectSchema>

export const resourceSchema = z.object({
  id: idSchema,
  title: titleSchema("Nomi"),
  url: httpUrlSchema,
  type: z.enum(resourceTypes),
  note: z.string().trim().max(300).default(""),
  sort_order: sortOrderSchema,
})
export type ResourceValues = z.output<typeof resourceSchema>

export const deadlineTypes = ["midterm", "final", "assignment", "other"] as const
export const deadlineTypeLabels: Record<(typeof deadlineTypes)[number], string> = {
  midterm: "Oraliq nazorat",
  final: "Yakuniy imtihon",
  assignment: "Assignment",
  other: "Boshqa",
}

export const deadlineSchema = z.object({
  id: idSchema,
  title: titleSchema("Sarlavha"),
  description: z.string().trim().max(1000),
  date: z
    .string()
    .min(1, "Sanani kiriting")
    .refine((v) => !Number.isNaN(new Date(v).getTime()), "Sana notoʻgʻri"),
  type: z.enum(deadlineTypes),
  subject_id: z.union([z.literal(""), z.string().uuid()]).transform((v) => (v === "" ? null : v)),
})
export type DeadlineInput = z.input<typeof deadlineSchema>
export type DeadlineValues = z.output<typeof deadlineSchema>

export const settingsSchema = z.object({
  telegram_group_url: optionalHttpUrlSchema,
  site_description: z.string().trim().max(300, "300 belgidan oshmasin"),
})
export type SettingsInput = z.input<typeof settingsSchema>
