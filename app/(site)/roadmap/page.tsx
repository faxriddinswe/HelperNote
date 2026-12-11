import { Map } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { PageIntro } from "@/components/content/page-intro"
import { EmptyState } from "@/components/shared/empty-state"
import { NamedIcon } from "@/components/shared/named-icon"
import { getTopTracks } from "@/lib/data/public"

export const metadata: Metadata = {
  title: "Roadmap",
  description: "Dasturlash va tahlil yoʻnalishlari uchun bosqichma-bosqich oʻquv yoʻl xaritalari.",
  alternates: { canonical: "/roadmap" },
}

export default async function RoadmapIndexPage() {
  const tracks = await getTopTracks()

  return (
    <>
      <PageIntro
        title="Roadmap"
        description="2-kursdagi oʻz yoʻnalishingizni tanlang va bosqichma-bosqich oʻrganing."
      />
      {tracks.length === 0 ? (
        <EmptyState icon={Map} title="Roadmaplar tez orada qoʻshiladi" />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track) => (
            <li key={track.id}>
              <Link
                href={`/roadmap/${track.slug}`}
                className="bg-card shadow-soft hover:border-primary/40 focus-visible:ring-ring flex h-full flex-col gap-4 rounded-2xl border p-5 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="bg-primary-soft text-primary-text flex size-10 items-center justify-center rounded-xl">
                  <NamedIcon name={track.icon} className="size-5" aria-hidden />
                </span>
                <span className="space-y-1">
                  <span className="block font-semibold">{track.title}</span>
                  <span className="text-muted-foreground line-clamp-2 block text-sm">
                    {track.description}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
