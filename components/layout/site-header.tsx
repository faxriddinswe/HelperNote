import { SearchTrigger } from "@/components/search/search-trigger"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Logo } from "./logo"
import { DesktopNav } from "./nav-links"

/** Floating pill navigation bar. */
export function SiteHeader() {
  return (
    <header className="sticky top-3 z-30 px-3 sm:px-6">
      <div className="glass shadow-soft mx-auto flex h-14 max-w-6xl items-center gap-3 rounded-2xl border px-3 sm:h-16 sm:px-4">
        <Logo />
        <DesktopNav />
        <div className="ml-auto flex items-center gap-1">
          <SearchTrigger />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
