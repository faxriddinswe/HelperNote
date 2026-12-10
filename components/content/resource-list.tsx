import {
  BookOpen,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Link2,
  Video,
  type LucideIcon,
} from "lucide-react"

import { resourceTypeLabels, type ResourceKind } from "@/lib/validation/common"

export const RESOURCE_ICONS: Record<string, LucideIcon> = {
  book: BookOpen,
  video: Video,
  course: GraduationCap,
  website: Globe,
  article: FileText,
  other: Link2,
}

export interface ResourceItem {
  id: string
  title: string
  url: string
  type: string
  note?: string
}

/** Resources grouped by type, each with an icon. */
export function ResourceList({ resources }: { resources: ResourceItem[] }) {
  const groups = new Map<string, ResourceItem[]>()
  for (const resource of resources) {
    groups.set(resource.type, [...(groups.get(resource.type) ?? []), resource])
  }

  return (
    <div className="space-y-6">
      {Array.from(groups).map(([type, items]) => {
        const Icon = RESOURCE_ICONS[type] ?? Link2
        return (
          <div key={type} className="space-y-2">
            <h3 className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
              <Icon className="size-4" aria-hidden />
              {resourceTypeLabels[type as ResourceKind] ?? type}
            </h3>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-card hover:border-primary/40 focus-visible:ring-ring flex items-start justify-between gap-3 rounded-xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium">{item.title}</span>
                      {item.note && (
                        <span className="text-muted-foreground block text-sm">{item.note}</span>
                      )}
                    </span>
                    <ExternalLink
                      className="text-muted-foreground group-hover:text-foreground mt-1 size-4 shrink-0"
                      aria-hidden
                    />
                    <span className="sr-only">(yangi oynada ochiladi)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
