"use client"

import { ArrowUp, ListTree } from "lucide-react"
import { useEffect, useState } from "react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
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

/** Floating "Mundarija" and back-to-top buttons for small screens. */
function MobileToc({ items, activeId }: { items: TocItem[]; activeId: string | null }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const fab =
    "glass shadow-soft focus-visible:ring-ring flex h-11 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none"

  return (
    <div className="fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-2 lg:hidden">
      {scrolled && (
        <button
          type="button"
          aria-label="Tepaga qaytish"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={cn(fab, "w-11 px-0")}
        >
          <ArrowUp className="size-5" aria-hidden />
        </button>
      )}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button type="button" className={fab}>
            <ListTree className="size-4" aria-hidden />
            Mundarija
          </button>
        </SheetTrigger>
        <SheetContent
          side="bottom"
          className="max-h-[75dvh] rounded-t-3xl pb-[env(safe-area-inset-bottom)]"
        >
          <SheetHeader>
            <SheetTitle>Mundarija</SheetTitle>
            <SheetDescription className="sr-only">Maqola boʻlimlariga oʻtish</SheetDescription>
          </SheetHeader>
          <div
            className="overflow-y-auto px-4 pb-4"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) setOpen(false)
            }}
          >
            <TocLinks items={items} activeId={activeId} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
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
    return <MobileToc items={items} activeId={activeId} />
  }

  return (
    <nav aria-label="Mundarija" className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto">
      <p className="mb-3 text-sm font-medium">Mundarija</p>
      <TocLinks items={items} activeId={activeId} />
    </nav>
  )
}
