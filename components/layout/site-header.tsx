import Link from "next/link"
import { Search, Send } from "lucide-react"

import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Button } from "@/components/ui/button"
import { getSettings } from "@/lib/data/public"
import { Logo } from "./logo"
import { DesktopNav } from "./nav-links"

export async function SiteHeader() {
  const { telegramUrl } = await getSettings()

  return (
    <header className="bg-background/80 sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Logo />
        <DesktopNav />
        <div className="ml-auto flex items-center gap-1">
          {/* Becomes the Ctrl/Cmd+K palette trigger in the search phase. */}
          <Button
            variant="outline"
            size="sm"
            asChild
            className="text-muted-foreground hidden sm:inline-flex"
          >
            <Link href="/qidiruv">
              <Search className="size-4" aria-hidden />
              Qidirish
              <kbd className="bg-muted ml-4 rounded border px-1.5 font-mono text-[10px]">
                Ctrl K
              </kbd>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild className="sm:hidden">
            <Link href="/qidiruv" aria-label="Qidirish">
              <Search className="size-4" />
            </Link>
          </Button>
          <ThemeToggle />
          {telegramUrl && (
            <Button size="sm" asChild className="hidden sm:inline-flex">
              <a href={telegramUrl} target="_blank" rel="noopener noreferrer">
                <Send className="size-4" aria-hidden />
                Telegram
              </a>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
