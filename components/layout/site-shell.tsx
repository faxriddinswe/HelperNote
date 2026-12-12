import type { ReactNode } from "react"

import { SearchProvider } from "@/components/search/search-provider"
import { BackButton } from "./back-button"
import { MobileBottomNav } from "./nav-links"
import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"

/** Public site chrome: header, footer and the mobile bottom navigation. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SearchProvider>
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pt-10 pb-10 sm:px-6 sm:pt-14">
        <BackButton />
        {children}
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </SearchProvider>
  )
}
