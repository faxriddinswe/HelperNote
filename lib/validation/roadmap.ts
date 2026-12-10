import { z } from "zod"

import { httpUrlSchema, resourceTypes, slugSchema, sortOrderSchema, titleSchema } from "./common"

const idSchema = z.string().uuid().optional()

export const nodeTypes = ["topic", "subtopic", "recommended", "optional"] as const

export const trackSchema = z.object({
  id: idSchema,
  title: titleSchema("Nomi"),
  slug: slugSchema,
  description: z.string().trim().max(500, "500 belgidan oshmasin"),
  icon: z.string().trim().min(1, "Ikonka nomini kiriting").max(60),
  parent_id: z.union([z.literal(""), z.string().uuid()]).transform((v) => (v === "" ? null : v)),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
})
export type TrackInput = z.input<typeof trackSchema>
export type TrackValues = z.output<typeof trackSchema>

export const nodeSchema = z.object({
  id: idSchema,
  track_id: z.string().uuid(),
  parent_id: z.string().uuid().nullable(),
  title: titleSchema("Sarlavha"),
  description: z.string(),
  node_type: z.enum(nodeTypes),
})
export type NodeInput = z.input<typeof nodeSchema>
export type NodeValues = z.output<typeof nodeSchema>

export const nodeResourceSchema = z.object({
  id: idSchema,
  title: titleSchema("Nomi"),
  url: httpUrlSchema,
  type: z.enum(resourceTypes),
})
export type NodeResourceInput = z.input<typeof nodeResourceSchema>
export type NodeResourceValues = z.output<typeof nodeResourceSchema>

export const reorderSchema = z.array(
  z.object({
    id: z.string().uuid(),
    parent_id: z.string().uuid().nullable(),
    sort_order: z.number().int().min(0),
  }),
)
