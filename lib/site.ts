import { BookOpen, CalendarDays, FileText, Home, Map, type LucideIcon } from "lucide-react"

export const siteConfig = {
  name: "HelperNote",
  description:
    "Foundation (1-kurs) talabalari uchun qoʻllanma: imtihonlar, topshiriqlar, grant, maslahatlar va karyera yoʻl xaritalari.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://helpernote.vercel.app",
  // Real value is stored in the `settings` table (set via admin panel).
  telegramUrl: "https://t.me/" as string,
} as const

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { href: "/", label: "Bosh sahifa", icon: Home },
  { href: "/bolimlar/orientatsiya", label: "Boʻlimlar", icon: FileText },
  { href: "/fanlar", label: "Fanlar", icon: BookOpen },
  { href: "/roadmap", label: "Roadmap", icon: Map },
  { href: "/taqvim", label: "Taqvim", icon: CalendarDays },
]
