import { cacheLife, cacheTag } from "next/cache"

import { sanitizeRichHtml } from "@/lib/sanitize"
import { createPublicClient } from "@/lib/supabase/public"
import type {
  Article,
  Deadline,
  NodeResource,
  RoadmapNode,
  Section,
  Subject,
  SubjectResource,
  Track,
} from "@/types"

/**
 * Read-only queries for public pages. Each one is cached (Cache Components) and tagged
 * "content"; entries refresh every minute, so edits made in Supabase appear shortly.
 * The anon client + RLS guarantee only published content is ever returned.
 */
export const CONTENT_TAG = "content"

function fail(scope: string, message: string): never {
  throw new Error(`Failed to load ${scope}: ${message}`)
}

export async function getSettings(): Promise<{ telegramUrl: string; siteDescription: string }> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient().from("settings").select("key, value")
  if (error) fail("settings", error.message)

  const map = new Map((data ?? []).map((row) => [row.key, row.value]))
  const text = (key: string) => (typeof map.get(key) === "string" ? (map.get(key) as string) : "")
  return { telegramUrl: text("telegram_group_url"), siteDescription: text("site_description") }
}

export async function getSections(): Promise<(Section & { articleCount: number })[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient()
    .from("sections")
    .select("*, articles(count)")
    .order("sort_order")
  if (error) fail("sections", error.message)

  return (data ?? []).map(({ articles, ...section }) => ({
    ...section,
    articleCount: articles[0]?.count ?? 0,
  }))
}

export type ArticleSummary = Pick<
  Article,
  "id" | "slug" | "title" | "excerpt" | "published_at" | "updated_at"
>

export async function getSectionWithArticles(
  slug: string,
): Promise<{ section: Section; articles: ArticleSummary[] } | null> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const supabase = createPublicClient()
  const { data: section, error } = await supabase
    .from("sections")
    .select("*")
    .eq("slug", slug)
    .maybeSingle()
  if (error) fail("section", error.message)
  if (!section) return null

  const { data: articles, error: articlesError } = await supabase
    .from("articles")
    .select("id, slug, title, excerpt, published_at, updated_at")
    .eq("section_id", section.id)
    .order("sort_order")
    .order("published_at", { ascending: false })
  if (articlesError) fail("articles", articlesError.message)

  return { section, articles: articles ?? [] }
}

export type ArticleNeighbor = Pick<Article, "slug" | "title">

export async function getArticle(slug: string): Promise<{
  article: Article
  section: Pick<Section, "slug" | "title">
  prev: ArticleNeighbor | null
  next: ArticleNeighbor | null
} | null> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const supabase = createPublicClient()
  const { data: article, error } = await supabase
    .from("articles")
    .select("*, sections(slug, title)")
    .eq("slug", slug)
    .maybeSingle()
  if (error) fail("article", error.message)
  if (!article) return null

  const { sections: section, ...rest } = article
  const { data: siblings, error: siblingsError } = await supabase
    .from("articles")
    .select("slug, title")
    .eq("section_id", article.section_id)
    .order("sort_order")
    .order("published_at", { ascending: false })
  if (siblingsError) fail("article neighbors", siblingsError.message)

  const list = siblings ?? []
  const index = list.findIndex((item) => item.slug === slug)
  return {
    article: { ...rest, content_html: sanitizeRichHtml(rest.content_html) },
    section: section ?? { slug: "", title: "" },
    prev: index > 0 ? list[index - 1] : null,
    next: index >= 0 && index < list.length - 1 ? list[index + 1] : null,
  }
}

export async function getArticleSlugs(): Promise<string[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient().from("articles").select("slug")
  if (error) fail("article slugs", error.message)
  return (data ?? []).map((row) => row.slug)
}

export async function getSectionSlugs(): Promise<string[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient().from("sections").select("slug")
  if (error) fail("section slugs", error.message)
  return (data ?? []).map((row) => row.slug)
}

export type SubjectSummary = Pick<Subject, "id" | "slug" | "name" | "semester" | "credits">

export async function getSubjects(): Promise<SubjectSummary[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient()
    .from("subjects")
    .select("id, slug, name, semester, credits")
    .order("semester")
    .order("sort_order")
  if (error) fail("subjects", error.message)
  return data ?? []
}

export async function getSubject(
  slug: string,
): Promise<{ subject: Subject; resources: SubjectResource[] } | null> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const supabase = createPublicClient()
  const { data: subject, error } = await supabase
    .from("subjects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle()
  if (error) fail("subject", error.message)
  if (!subject) return null

  const { data: resources, error: resourcesError } = await supabase
    .from("subject_resources")
    .select("*")
    .eq("subject_id", subject.id)
    .order("sort_order")
  if (resourcesError) fail("subject resources", resourcesError.message)

  return {
    subject: {
      ...subject,
      description: sanitizeRichHtml(subject.description),
      exam_format: sanitizeRichHtml(subject.exam_format),
      key_topics: sanitizeRichHtml(subject.key_topics),
      tips: sanitizeRichHtml(subject.tips),
    },
    resources: resources ?? [],
  }
}

export async function getSubjectSlugs(): Promise<string[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient().from("subjects").select("slug")
  if (error) fail("subject slugs", error.message)
  return (data ?? []).map((row) => row.slug)
}

export type DeadlineItem = Pick<Deadline, "id" | "title" | "description" | "date" | "type"> & {
  subject: { name: string; slug: string } | null
}

/** All deadlines, soonest first. "Upcoming vs past" is decided on the client with the real clock. */
export async function getDeadlines(): Promise<DeadlineItem[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient()
    .from("deadlines")
    .select("id, title, description, date, type, subjects(name, slug)")
    .order("date")
  if (error) fail("deadlines", error.message)

  return (data ?? []).map(({ subjects, ...deadline }) => ({ ...deadline, subject: subjects }))
}

export type TrackSummary = Pick<
  Track,
  "id" | "slug" | "title" | "description" | "icon" | "color" | "parent_id"
>

export async function getTopTracks(): Promise<TrackSummary[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient()
    .from("tracks")
    .select("id, slug, title, description, icon, color, parent_id")
    .is("parent_id", null)
    .order("sort_order")
  if (error) fail("tracks", error.message)
  return data ?? []
}

export interface RoadmapTreeNode extends RoadmapNode {
  resources: NodeResource[]
}

export interface TrackData {
  track: Track
  parent: Pick<Track, "slug" | "title"> | null
  children: TrackSummary[]
  nodes: RoadmapTreeNode[]
}

/** A track by slug (optionally required to be a child of `parentSlug`) with its nodes + resources. */
export async function getTrackData(slug: string, parentSlug?: string): Promise<TrackData | null> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const supabase = createPublicClient()
  const { data: track, error } = await supabase
    .from("tracks")
    .select("*")
    .eq("slug", slug)
    .maybeSingle()
  if (error) fail("track", error.message)
  if (!track) return null

  let parent: TrackData["parent"] = null
  if (track.parent_id) {
    const { data } = await supabase
      .from("tracks")
      .select("slug, title")
      .eq("id", track.parent_id)
      .maybeSingle()
    parent = data
  }
  if (parentSlug !== undefined ? parent?.slug !== parentSlug : parent !== null) return null

  const [{ data: children, error: childrenError }, { data: nodes, error: nodesError }] =
    await Promise.all([
      supabase
        .from("tracks")
        .select("id, slug, title, description, icon, color, parent_id")
        .eq("parent_id", track.id)
        .order("sort_order"),
      supabase
        .from("roadmap_nodes")
        .select("*, node_resources(*)")
        .eq("track_id", track.id)
        .order("sort_order"),
    ])
  if (childrenError) fail("child tracks", childrenError.message)
  if (nodesError) fail("roadmap nodes", nodesError.message)

  return {
    track,
    parent,
    children: children ?? [],
    nodes: (nodes ?? []).map(({ node_resources, ...node }) => ({
      ...node,
      description: sanitizeRichHtml(node.description),
      resources: [...node_resources].sort((a, b) => a.sort_order - b.sort_order),
    })),
  }
}

/** Every published track path, used for static params and the sitemap. */
export async function getTrackPaths(): Promise<{ slug: string; parentSlug: string | null }[]> {
  "use cache"
  cacheTag(CONTENT_TAG)
  cacheLife("minutes")

  const { data, error } = await createPublicClient().from("tracks").select("slug, parent_id, id")
  if (error) fail("track paths", error.message)
  const rows = data ?? []
  return rows.map((row) => ({
    slug: row.slug,
    parentSlug: rows.find((p) => p.id === row.parent_id)?.slug ?? null,
  }))
}
