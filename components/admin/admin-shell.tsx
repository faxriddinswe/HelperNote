import { ExternalLink, LogOut } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { signOut } from "@/app/admin/actions"
import { Logo } from "@/components/layout/logo"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Button } from "@/components/ui/button"
import { requireAdmin } from "@/lib/auth/admin"
import { AdminMobileNav } from "./admin-mobile-nav"
import { AdminNav } from "./admin-nav"

/** Authenticated admin chrome. Redirects unless the visitor is an admin. */
export async function AdminShell({ children }: { children: ReactNode }) {
  const admin = await requireAdmin()

  return (
    <div className="flex min-h-dvh">
      <aside className="bg-card/40 sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r p-4 lg:flex">
        <div className="px-2 pb-6">
          <Logo />
          <p className="text-muted-foreground mt-1 pl-9 text-xs">Admin panel</p>
        </div>
        <AdminNav />
        <div className="mt-auto space-y-3 border-t pt-4">
          <p className="text-muted-foreground truncate px-2 text-xs" title={admin.email}>
            {admin.email}
          </p>
          <form action={signOut}>
            <Button variant="ghost" size="sm" className="w-full justify-start" type="submit">
              <LogOut className="size-4" aria-hidden />
              Chiqish
            </Button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="bg-background/80 sticky top-0 z-20 flex h-14 items-center gap-2 border-b px-4 backdrop-blur sm:px-6">
          <AdminMobileNav />
          <span className="font-medium lg:hidden">Admin</span>
          <div className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/" target="_blank">
                Saytni koʻrish
                <ExternalLink className="size-3.5" aria-hidden />
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
      </div>
    </div>
  )
}
