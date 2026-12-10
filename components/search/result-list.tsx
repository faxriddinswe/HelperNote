import { BookOpen, GraduationCap, Map, type LucideIcon } from "lucide-react"

import { KIND_LABELS } from "@/lib/search"
import type { SearchResult } from "@/types"

export const KIND_ICONS: Record<string, LucideIcon> = {
  article: BookOpen,
  subject: GraduationCap,
  node: Map,
}

export function kindLabel(kind: string) {
  return KIND_LABELS[kind] ?? kind
}

/** Plain-text snippet: the RPC may wrap matches in markers; strip any tags to be safe. */
export function cleanSnippet(snippet: string) {
  return snippet.replace(/<[^>]+>/g, "")
}

export type { SearchResult }
