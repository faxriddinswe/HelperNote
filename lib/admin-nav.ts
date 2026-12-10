import {
  CalendarDays,
  FileText,
  FolderTree,
  GraduationCap,
  LayoutDashboard,
  Map,
  Settings,
  type LucideIcon,
} from "lucide-react"

export interface AdminNavItem {
  href: string
  label: string
  icon: LucideIcon
  /** False until the page exists (built in the next phases). */
  ready: boolean
}

export const adminNav: AdminNavItem[] = [
  { href: "/admin", label: "Boshqaruv", icon: LayoutDashboard, ready: true },
  { href: "/admin/bolimlar", label: "Boʻlimlar", icon: FolderTree, ready: false },
  { href: "/admin/maqolalar", label: "Maqolalar", icon: FileText, ready: false },
  { href: "/admin/fanlar", label: "Fanlar", icon: GraduationCap, ready: false },
  { href: "/admin/roadmap", label: "Roadmap", icon: Map, ready: false },
  { href: "/admin/deadline", label: "Deadlinelar", icon: CalendarDays, ready: false },
  { href: "/admin/sozlamalar", label: "Sozlamalar", icon: Settings, ready: false },
]
