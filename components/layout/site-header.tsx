import { Send } from "lucide-react"

import { SearchTrigger } from "@/components/search/search-trigger"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Button } from "@/components/ui/button"
import { getSettings } from "@/lib/data/public"
import { Logo } from "./logo"
import { DesktopNav } from "./nav-links"

export async function SiteHeader() {
  const { telegramUrl } = await getSettings()

  return (
    <header className="bg-background/80 sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6 xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <Logo />
        <DesktopNav />
        <div className="ml-auto flex items-center gap-1 xl:justify-self-end">
          <SearchTrigger />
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
