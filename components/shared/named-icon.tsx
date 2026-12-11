import type { ComponentProps } from "react"

import { BookOpen } from "lucide-react"

import { ICONS } from "@/lib/icons"

/** Renders a lucide icon chosen by name in the database; unknown names fall back to a book. */
export function NamedIcon({
  name,
  ...props
}: { name: string | null | undefined } & ComponentProps<typeof BookOpen>) {
  const Icon = (name && ICONS[name]) || BookOpen
  return <Icon {...props} />
}
