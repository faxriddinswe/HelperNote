import {
  Award,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  Home,
  Lightbulb,
  Map,
  Megaphone,
  type LucideIcon,
} from "lucide-react"

export const siteConfig = {
  name: "HelperNote",
  description:
    "Foundation (1-kurs) talabalari uchun qoʻllanma: imtihonlar, topshiriqlar, grant, maslahatlar va karyera yoʻl xaritalari.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://helpernote.vercel.app",
} as const

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { href: "/", label: "Asosiy", icon: Home },
  { href: "/fanlar", label: "Fanlar", icon: BookOpen },
  { href: "/roadmap", label: "Roadmaps", icon: Map },
  { href: "/bolimlar/assignment-yozish", label: "Assignment", icon: ClipboardCheck },
  { href: "/bolimlar/grant", label: "Grant", icon: Award },
  { href: "/bolimlar/foydali-kanallar", label: "Foydali kanallar", icon: Megaphone },
  { href: "/bolimlar/maslahatlar", label: "Maslahatlar", icon: Lightbulb },
]

/** Pages reachable from the footer and search palette but not shown in the top bar. */
export const extraNavItems: NavItem[] = [
  { href: "/bolimlar", label: "Barcha boʻlimlar", icon: FileText },
  { href: "/taqvim", label: "Taqvim", icon: CalendarDays },
]
