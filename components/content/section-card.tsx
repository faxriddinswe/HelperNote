import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { NamedIcon } from "@/components/shared/named-icon"
import type { Section } from "@/types"

export function SectionCard({
  section,
  articleCount,
  href,
  footer,
}: {
  section: Pick<Section, "slug" | "title" | "description" | "icon">
  articleCount?: number
  /** Overrides the default /bolimlar/<slug> link (for cards that point to other pages). */
  href?: string
  /** Overrides the default "N ta maqola" line; pass null to hide it. */
  footer?: string | null
}) {
  const footerText = footer === undefined ? `${articleCount ?? 0} ta maqola` : footer
  return (
    <Link
      href={href ?? `/bolimlar/${section.slug}`}
      className="group bg-card shadow-soft hover:border-primary/40 focus-visible:ring-ring relative flex h-full flex-col gap-4 rounded-2xl border p-5 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
    >
      <div className="flex items-start justify-between">
        <span className="bg-primary-soft text-primary-text flex size-10 items-center justify-center rounded-xl">
          <NamedIcon name={section.icon} className="size-5" aria-hidden />
        </span>
        <ArrowUpRight
          className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </div>
      <div className="space-y-1">
        <h3 className="font-semibold">{section.title}</h3>
        <p className="text-muted-foreground line-clamp-2 text-sm">{section.description}</p>
      </div>
      {footerText && <p className="text-muted-foreground mt-auto text-xs">{footerText}</p>}
    </Link>
  )
}
