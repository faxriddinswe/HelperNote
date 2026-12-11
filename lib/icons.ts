import {
  Award,
  BookOpen,
  Brain,
  Briefcase,
  CalendarDays,
  ChartColumn,
  ClipboardCheck,
  CodeXml,
  Compass,
  GraduationCap,
  LayoutDashboard,
  Lightbulb,
  Map,
  PenLine,
  Rocket,
  Server,
  Target,
  type LucideIcon,
} from "lucide-react"

/**
 * Icons content can reference by (kebab-case lucide) name. A fixed map keeps the
 * public bundle small: we never import the whole lucide icon set.
 */
export const ICONS: Record<string, LucideIcon> = {
  award: Award,
  "book-open": BookOpen,
  brain: Brain,
  briefcase: Briefcase,
  "calendar-days": CalendarDays,
  "chart-column": ChartColumn,
  "clipboard-check": ClipboardCheck,
  "code-xml": CodeXml,
  compass: Compass,
  "graduation-cap": GraduationCap,
  "layout-dashboard": LayoutDashboard,
  lightbulb: Lightbulb,
  map: Map,
  "pen-line": PenLine,
  rocket: Rocket,
  server: Server,
  target: Target,
}

export const ICON_NAMES = Object.keys(ICONS)
