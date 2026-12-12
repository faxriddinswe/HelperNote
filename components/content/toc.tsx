"use client"

import { ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

import type { TocItem } from "@/lib/rich-text"
import { cn } from "@/lib/utils"

function TocLinks({ items, activeId }: { items: TocItem[]; activeId: string | null }) {
  return (
    <ul className="space-y-0.5 text-sm">
      {items.map((item) => (
        <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
          <a
            href={`#${item.id}`}
            aria-current={activeId === item.id ? "location" : undefined}
            className={cn(
              "focus-visible:ring-ring block rounded py-2 transition-colors focus-visible:ring-2 focus-visible:outline-none",
              activeId === item.id
                ? "text-primary-text font-medium"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Table of contents: collapsible on mobile, sticky with scroll-spy on desktop. */
export function Toc({ items, variant }: { items: TocItem[]; variant: "mobile" | "desktop" }) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActiveId(visible[0].target.id)
      },
      { rootMargin: "-80px 0px -65% 0px" },
    )
    headings.forEach((heading) => observer.observe(heading))
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  if (variant === "mobile") {
    return (
      <details className="group glass mb-8 rounded-xl border">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
          Mundarija
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="border-t px-4 py-3">
          <TocLinks items={items} activeId={activeId} />
        </div>
      </details>
    )
  }

  return (
    <nav aria-label="Mundarija" className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto">
      <p className="mb-3 text-sm font-medium">Mundarija</p>
      <TocLinks items={items} activeId={activeId} />
    </nav>
  )
}
