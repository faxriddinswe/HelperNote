import Link from "next/link"

import { extraNavItems, navItems, siteConfig } from "@/lib/site"
import { Logo } from "./logo"

const COLUMNS = [
  {
    title: "Boʻlimlar",
    hrefs: ["/fanlar", "/roadmap", "/bolimlar/assignment-yozish", "/bolimlar/grant"],
  },
  {
    title: "Foydali",
    hrefs: ["/bolimlar/foydali-kanallar", "/bolimlar/maslahatlar", "/taqvim", "/bolimlar"],
  },
]

export function SiteFooter() {
  const all = [...navItems, ...extraNavItems]
  return (
    <footer className="mt-24 overflow-hidden border-t pb-20 xl:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 pb-8 sm:px-6 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="text-muted-foreground max-w-sm">{siteConfig.description}</p>
        </div>
        <nav aria-label="Pastki navigatsiya" className="grid grid-cols-2 gap-6">
          {COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3">
              <p className="text-muted-foreground font-mono text-xs tracking-[0.14em] uppercase">
                {col.title}
              </p>
              <ul className="space-y-2 text-sm">
                {col.hrefs.map((href) => {
                  const item = all.find((i) => i.href === href)
                  return item ? (
                    <li key={href}>
                      <Link href={href} className="hover:text-primary-text transition-colors">
                        {item.label}
                      </Link>
                    </li>
                  ) : null
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-1 border-t px-4 py-5 text-sm sm:flex-row sm:justify-between sm:px-6">
        <p>© 2026 HelperNote. Barcha huquqlar himoyalangan.</p>
        <p>
          Loyiha asoschisi:{" "}
          <a
            href="https://t.me/Faxriddin_Baxtiyorov"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary-text underline-offset-4 transition-colors hover:underline"
          >
            Faxriddin Baxtiyorov
          </a>
        </p>
      </div>
      <div
        aria-hidden
        className="pointer-events-none -mb-[0.2em] text-center text-[18vw] leading-none font-semibold tracking-tighter text-transparent select-none xl:text-[13rem]"
        style={{ WebkitTextStroke: "1px var(--border)" }}
      >
        HelperNote
      </div>
    </footer>
  )
}
