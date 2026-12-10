"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { adminNav } from "@/lib/admin-nav"
import { cn } from "@/lib/utils"

export function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav aria-label="Admin navigatsiya">
      <ul className="space-y-1">
        {adminNav.map(({ href, label, icon: Icon, ready }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href)
          const base =
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

          return (
            <li key={href}>
              {ready ? (
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    base,
                    active
                      ? "bg-accent text-foreground font-medium"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className={cn(base, "text-muted-foreground/60 cursor-not-allowed")}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                  <span className="bg-muted ml-auto rounded px-1.5 py-0.5 text-[10px] uppercase">
                    tez orada
                  </span>
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
