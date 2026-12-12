"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Ellipsis, Search } from "lucide-react"
import { useState } from "react"

import { useSearchPalette } from "@/components/search/search-provider"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { extraNavItems, navItems } from "@/lib/site"
import { cn } from "@/lib/utils"

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
}

export function DesktopNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Asosiy navigatsiya" className="mx-auto hidden items-center gap-0.5 xl:flex">
      {navItems.map((item) => {
        const active = isActive(pathname, item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "focus-visible:ring-ring rounded-lg px-2.5 py-1.5 text-sm whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none",
              active
                ? "bg-primary-soft text-primary-text font-medium"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

const PRIMARY_HREFS = ["/", "/fanlar", "/roadmap", "/bolimlar/grant"]

export function MobileBottomNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { openSearch } = useSearchPalette()
  const primary = navItems.filter((item) => PRIMARY_HREFS.includes(item.href))
  const more = [...navItems.filter((item) => !PRIMARY_HREFS.includes(item.href)), ...extraNavItems]
  const moreActive = more.some((item) => isActive(pathname, item.href))

  const tab =
    "focus-visible:ring-ring flex w-full flex-col items-center gap-1 py-2 text-[11px] focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"

  return (
    <nav
      aria-label="Mobil navigatsiya"
      className="glass fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)] xl:hidden"
    >
      <ul className="mx-auto flex max-w-xl">
        {primary.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href)
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  tab,
                  active ? "text-primary-text font-medium" : "text-muted-foreground",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </Link>
            </li>
          )
        })}
        <li className="flex-1">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className={cn(
                  tab,
                  moreActive ? "text-primary-text font-medium" : "text-muted-foreground",
                )}
              >
                <Ellipsis className="size-5" aria-hidden />
                Yana
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-3xl pb-[env(safe-area-inset-bottom)]">
              <SheetHeader>
                <SheetTitle>Boʻlimlar</SheetTitle>
                <SheetDescription className="sr-only">Qoʻshimcha sahifalar</SheetDescription>
              </SheetHeader>
              <ul className="grid grid-cols-2 gap-2 px-4 pb-4">
                {more.map(({ href, label, icon: Icon }) => {
                  const active = isActive(pathname, href)
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center gap-3 rounded-2xl border p-3 font-medium",
                          active && "bg-primary-soft text-primary-text",
                        )}
                      >
                        <Icon className="size-5 shrink-0" aria-hidden />
                        {label}
                      </Link>
                    </li>
                  )
                })}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false)
                      openSearch()
                    }}
                    className="flex min-h-12 w-full items-center gap-3 rounded-2xl border p-3 font-medium"
                  >
                    <Search className="size-5 shrink-0" aria-hidden />
                    Qidirish
                  </button>
                </li>
              </ul>
            </SheetContent>
          </Sheet>
        </li>
      </ul>
    </nav>
  )
}
