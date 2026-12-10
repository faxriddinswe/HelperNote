import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { TrackPage } from "@/components/roadmap/track-page"
import { getTrackData, getTrackPaths } from "@/lib/data/public"

export async function generateStaticParams() {
  const paths = await getTrackPaths().catch(() => [])
  const top = paths.filter((p) => p.parentSlug === null).map((p) => ({ track: p.slug }))
  return top.length > 0 ? top : [{ track: "_" }]
}

export async function generateMetadata({
  params,
}: PageProps<"/roadmap/[track]">): Promise<Metadata> {
  const { track } = await params
  const data = await getTrackData(track)
  if (!data) return { title: "Roadmap topilmadi", robots: { index: false } }
  return {
    title: `${data.track.title} roadmap`,
    description: data.track.description || undefined,
    alternates: { canonical: `/roadmap/${track}` },
  }
}

export default async function TrackRoute({ params }: PageProps<"/roadmap/[track]">) {
  const { track } = await params
  const data = await getTrackData(track)
  if (!data) notFound()
  return <TrackPage data={data} />
}
