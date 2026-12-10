import type { MetadataRoute } from "next"

import { getArticleSlugs, getSectionSlugs, getSubjectSlugs, getTrackPaths } from "@/lib/data/public"
import { siteConfig } from "@/lib/site"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, sections, subjects, tracks] = await Promise.all([
    getArticleSlugs(),
    getSectionSlugs(),
    getSubjectSlugs(),
    getTrackPaths(),
  ])
  const url = (path: string) => `${siteConfig.url}${path}`

  return [
    ...["", "/bolimlar", "/fanlar", "/roadmap", "/taqvim"].map((path) => ({ url: url(path) })),
    ...sections.map((slug) => ({ url: url(`/bolimlar/${slug}`) })),
    ...articles.map((slug) => ({ url: url(`/maqola/${slug}`) })),
    ...subjects.map((slug) => ({ url: url(`/fanlar/${slug}`) })),
    ...tracks.map((t) => ({
      url: url(t.parentSlug ? `/roadmap/${t.parentSlug}/${t.slug}` : `/roadmap/${t.slug}`),
    })),
  ]
}
