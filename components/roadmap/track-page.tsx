import { ExternalLink, Map } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { PageIntro } from "@/components/content/page-intro"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { EmptyState } from "@/components/shared/empty-state"
import { NamedIcon } from "@/components/shared/named-icon"
import type { TrackData } from "@/lib/data/public"
import { TrackOverview } from "./track-overview"
import { TRACK_OVERVIEWS } from "@/lib/track-overviews"
import { RoadmapView } from "./roadmap-view"

type PdfRoadmap = {
  title: string
  file: string
  width: number
  height: number
  /** Original roadmap.sh page, linked so students can open the full version. */
  url?: string
  /** Multi-page PDFs are rendered as file-1.png, file-2.png, ... */
  pages?: number
  source?: string
}

/** roadmap.sh PDF exports, used with their permission. Files live in /public/roadmaps. */
const PDF_ROADMAPS: Record<string, PdfRoadmap[]> = {
  frontend: [
    {
      title: "Frontend",
      file: "frontend",
      width: 1217,
      height: 3582,
      url: "https://roadmap.sh/frontend",
    },
  ],
  backend: [
    {
      title: "Backend",
      file: "backend",
      width: 1110,
      height: 4011,
      url: "https://roadmap.sh/backend",
    },
  ],
  ai: [
    {
      title: "AI",
      file: "ai-data-scientist",
      width: 1110,
      height: 2452,
      url: "https://roadmap.sh/ai-data-scientist",
    },
  ],
  "data-analytics": [
    {
      title: "Data Analytics",
      file: "data-analyst",
      width: 1110,
      height: 3038,
      url: "https://roadmap.sh/data-analyst",
    },
  ],
  "business-analytics": [
    {
      title: "Business Analytics",
      file: "bi-analyst",
      width: 1110,
      height: 5867,
      url: "https://roadmap.sh/bi-analyst",
    },
  ],
  java: [
    { title: "Java", file: "java", width: 1110, height: 2292, url: "https://roadmap.sh/java" },
  ],
  javascript: [
    {
      title: "JavaScript",
      file: "javascript",
      width: 1110,
      height: 2923,
      url: "https://roadmap.sh/javascript",
    },
  ],
  csharp: [
    {
      title: "C# (90 kunlik reja)",
      file: "csharp",
      width: 909,
      height: 1286,
      pages: 4,
      source: "HelperNote",
    },
  ],
  python: [
    {
      title: "Python",
      file: "python",
      width: 1137,
      height: 1869,
      url: "https://roadmap.sh/python",
    },
  ],
}

export function TrackPage({ data }: { data: TrackData }) {
  const { track, parent, children, nodes } = data
  const pdfs = PDF_ROADMAPS[track.slug] ?? []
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

      <TrackOverview slug={track.slug} />

      {children.length > 0 && (
        <section aria-label="Yoʻnalishlar" className="mb-10">
          <div className="mb-5 space-y-2">
            <p className="eyebrow">Yoʻnalishlar</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Qaysi birini tanlaysiz?
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {children.map((child) => (
              <li key={child.id}>
                <Link
                  href={`/roadmap/${track.slug}/${child.slug}`}
                  className="glass hover:border-primary/40 focus-visible:ring-ring flex h-full items-center gap-3 rounded-xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <span className="bg-primary-soft text-primary-text flex size-10 shrink-0 items-center justify-center rounded-lg">
                    <NamedIcon name={child.icon} className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-medium">{child.title}</span>
                    <span className="text-muted-foreground line-clamp-2 text-sm">
                      {child.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(pdfs.length > 0 || nodes.length > 0) && TRACK_OVERVIEWS[track.slug] && (
        <div className="mb-6 space-y-2">
          <p className="eyebrow">Roadmap</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Oʻrganish yoʻli</h2>
        </div>
      )}

      {pdfs.map((pdf, pdfIndex) => (
        <section key={pdf.file} aria-label={`${pdf.title} roadmap`} className="mb-16">
          {pdfs.length > 1 && <h2 className="mb-4 text-2xl font-semibold">{pdf.title}</h2>}
          <div className="space-y-4">
            {Array.from({ length: pdf.pages ?? 1 }, (_, i) => (
              <Image
                key={i}
                src={`/roadmaps/${pdf.file}${pdf.pages ? `-${i + 1}` : ""}.png`}
                alt={`${pdf.title} roadmap diagrammasi${pdf.pages ? `, ${i + 1}-sahifa` : ""}`}
                width={pdf.width}
                height={pdf.height}
                priority={pdfIndex === 0 && i === 0}
                loading={pdfIndex === 0 && i === 0 ? undefined : "lazy"}
                sizes="(min-width: 1024px) 900px, 100vw"
                className="mx-auto h-auto w-full max-w-4xl rounded-xl border bg-white"
              />
            ))}
          </div>
          <p className="mt-3 text-center text-sm">
            <a
              href={`/roadmaps/${pdf.file}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-text inline-block py-2 underline underline-offset-4"
            >
              PDF yuklab olish
            </a>
            <span className="text-muted-foreground"> · Manba: {pdf.source ?? "roadmap.sh"}</span>
          </p>
          {pdf.url && (
            <div className="mt-4 flex justify-center">
              <a
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass hover:border-primary/40 focus-visible:ring-ring inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <ExternalLink className="size-4" aria-hidden />
                Roadmapni koʻrish
              </a>
            </div>
          )}
        </section>
      ))}

      {pdfs.length > 0 ? null : nodes.length > 0 ? (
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
    </>
  )
}
