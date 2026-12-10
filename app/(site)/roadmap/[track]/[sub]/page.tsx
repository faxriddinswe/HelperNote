import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { TrackPage } from "@/components/roadmap/track-page"
import { getTrackData, getTrackPaths } from "@/lib/data/public"

export async function generateStaticParams() {
  const paths = await getTrackPaths().catch(() => [])
  const sub = paths.flatMap((p) => (p.parentSlug ? [{ track: p.parentSlug, sub: p.slug }] : []))
  return sub.length > 0 ? sub : [{ track: "_", sub: "_" }]
}

export async function generateMetadata({
  params,
}: PageProps<"/roadmap/[track]/[sub]">): Promise<Metadata> {
  const { track, sub } = await params
  const data = await getTrackData(sub, track)
  if (!data) return { title: "Roadmap topilmadi", robots: { index: false } }
  return {
    title: `${data.track.title} roadmap`,
    description: data.track.description || undefined,
    alternates: { canonical: `/roadmap/${track}/${sub}` },
  }
}

export default async function SubTrackRoute({ params }: PageProps<"/roadmap/[track]/[sub]">) {
  const { track, sub } = await params
  const data = await getTrackData(sub, track)
  if (!data) notFound()
  return <TrackPage data={data} />
}
