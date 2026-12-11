import { ExternalLink, Map } from "lucide-react"
import Image from "next/image"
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

/** roadmap.sh PDF exports, used with their permission. Files live in /public/roadmaps. */
const PDF_ROADMAPS: Record<string, { file: string; width: number; height: number }> = {
  frontend: { file: "frontend", width: 1217, height: 3582 },
  backend: { file: "backend", width: 1110, height: 4011 },
  ai: { file: "ai-data-scientist", width: 1110, height: 2452 },
  "data-analytics": { file: "data-analyst", width: 1110, height: 3038 },
  "business-analytics": { file: "bi-analyst", width: 1110, height: 5867 },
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

      {PDF_ROADMAPS[track.slug] && (
        <section aria-label="Roadmap (PDF)" className="mb-12">
          <Image
            src={`/roadmaps/${PDF_ROADMAPS[track.slug].file}.png`}
            alt={`${track.title} roadmap diagrammasi`}
            width={PDF_ROADMAPS[track.slug].width}
            height={PDF_ROADMAPS[track.slug].height}
            sizes="(min-width: 1024px) 900px, 100vw"
            className="mx-auto h-auto w-full max-w-4xl rounded-xl border bg-white"
          />
          <p className="mt-3 text-center text-sm">
            <a
              href={`/roadmaps/${PDF_ROADMAPS[track.slug].file}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-text underline underline-offset-4"
            >
              PDF yuklab olish
            </a>
            <span className="text-muted-foreground"> · Manba: roadmap.sh</span>
          </p>
        </section>
      )}

      {PDF_ROADMAPS[track.slug] ? null : nodes.length > 0 ? (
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
