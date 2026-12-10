"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { navItems } from "@/lib/site"
import { cn } from "@/lib/utils"

export function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname.startsWith(href.split("/").slice(0, 2).join("/"))
}

export function DesktopNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Asosiy navigatsiya" className="hidden items-center gap-1 md:flex">
      {navItems
        .filter((i) => i.href !== "/")
        .map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "focus-visible:ring-ring rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none",
                active
                  ? "bg-accent text-foreground font-medium"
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

export function MobileBottomNav() {
  const pathname = usePathname()
  return (
    <nav
      aria-label="Mobil navigatsiya"
      className="bg-background/90 fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-visible:ring-ring flex flex-col items-center gap-1 py-2 text-[11px] focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset",
                  active ? "text-primary-text font-medium" : "text-muted-foreground",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
