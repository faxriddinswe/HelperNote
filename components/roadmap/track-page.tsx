import { ExternalLink, Map } from "lucide-react"
import Link from "next/link"

import { PageIntro } from "@/components/content/page-intro"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { EmptyState } from "@/components/shared/empty-state"
import { NamedIcon } from "@/components/shared/named-icon"
import type { TrackData } from "@/lib/data/public"
import { RoadmapView } from "./roadmap-view"

/** Official roadmap.sh pages, linked (not copied) so students can open the full original. */
const EXTERNAL_ROADMAPS: Record<string, string> = {
  frontend: "https://roadmap.sh/frontend",
  backend: "https://roadmap.sh/backend",
  ai: "https://roadmap.sh/ai-data-scientist",
  "data-analytics": "https://roadmap.sh/data-analyst",
  "business-analytics": "https://roadmap.sh/bi-analyst",
}

export function TrackPage({ data }: { data: TrackData }) {
  const { track, parent, children, nodes } = data
  const base = parent ? `/roadmap/${parent.slug}` : "/roadmap"

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Roadmap", href: "/roadmap" },
          ...(parent ? [{ label: parent.title, href: base }] : []),
          { label: track.title },
        ]}
      />
      <PageIntro title={track.title} description={track.description} />

      {children.length > 0 && (
        <section aria-label="Yoʻnalishlar" className="mb-10">
          <ul className="grid gap-3 sm:grid-cols-2">
            {children.map((child) => (
              <li key={child.id}>
                <Link
                  href={`/roadmap/${track.slug}/${child.slug}`}
                  className="bg-card hover:border-primary/40 focus-visible:ring-ring flex h-full items-center gap-3 rounded-xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <span className="bg-primary-soft text-primary-text flex size-10 shrink-0 items-center justify-center rounded-lg">
                    <NamedIcon name={child.icon} className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-medium">{child.title}</span>
                    <span className="text-muted-foreground line-clamp-1 text-sm">
                      {child.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {nodes.length > 0 ? (
        <RoadmapView nodes={nodes} />
      ) : (
        children.length === 0 && (
          <EmptyState
            icon={Map}
            title="Bu roadmap hali toʻldirilmagan"
            description="Tez orada qoʻshiladi."
          />
        )
      )}

      {EXTERNAL_ROADMAPS[track.slug] && (
        <div className="mt-8 flex justify-center">
          <a
            href={EXTERNAL_ROADMAPS[track.slug]}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card hover:border-primary/40 focus-visible:ring-ring inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <ExternalLink className="size-4" aria-hidden />
            Roadmapni koʻrish
          </a>
        </div>
      )}
    </>
  )
}
