import Link from "next/link"

import { getSettings } from "@/lib/data/public"
import { extraNavItems, navItems, siteConfig } from "@/lib/site"
import { Logo } from "./logo"

export async function SiteFooter() {
  const { telegramUrl } = await getSettings()
  return (
    <footer className="mt-24 border-t pb-20 xl:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="text-muted-foreground max-w-sm text-sm">{siteConfig.description}</p>
        </div>
        <nav aria-label="Pastki navigatsiya">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {[...navItems, ...extraNavItems].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {telegramUrl && (
              <li>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Telegram guruh
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <div className="text-muted-foreground border-t py-4 text-center text-xs">
        <p>© 2026 HelperNote. Talabalar uchun, talabalar tomonidan.</p>
        <p className="mt-1">
          Loyiha asoschisi:{" "}
          <span className="text-primary-text font-semibold">Faxriddin Baxtiyorov</span>
        </p>
      </div>
    </footer>
  )
}
