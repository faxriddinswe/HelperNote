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

import { resourceTypeLabels, type ResourceKind } from "@/lib/labels"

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

const FILE_SUFFIX = /\s*\((PPTX|PPT|DOCX|DOC|PDF|ZIP|XLSX|XLS)\)\s*$/i

/** Splits a trailing "(PPTX)"-style file type off the title so it can be shown as a badge. */
function splitFileType(title: string): { title: string; ext: string | null } {
  const match = FILE_SUFFIX.exec(title)
  return match
    ? { title: title.replace(FILE_SUFFIX, ""), ext: match[1].toUpperCase() }
    : { title, ext: null }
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
              {items.map((raw) => {
                const item = { ...raw, ...splitFileType(raw.title) }
                return (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-card hover:border-primary/40 focus-visible:ring-ring flex items-start justify-between gap-3 rounded-xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{item.title}</span>
                        {item.note && (
                          <span className="text-muted-foreground block text-sm">{item.note}</span>
                        )}
                      </span>
                      {item.ext && (
                        <span className="bg-primary-soft text-primary-text mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold">
                          {item.ext}
                        </span>
                      )}
                      <ExternalLink
                        className="text-muted-foreground group-hover:text-foreground mt-1 size-4 shrink-0"
                        aria-hidden
                      />
                      <span className="sr-only">(yangi oynada ochiladi)</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
