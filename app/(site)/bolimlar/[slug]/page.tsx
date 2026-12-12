import { FileText } from "lucide-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticleList } from "@/components/content/article-list"
import { TelegramChannels } from "@/components/content/telegram-channels"
import { AssignmentBriefs } from "@/components/content/assignment-briefs"
import { GrantContacts } from "@/components/content/grant-contacts"
import { PageIntro } from "@/components/content/page-intro"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { EmptyState } from "@/components/shared/empty-state"
import { TipCards } from "@/components/content/tip-cards"
import { getArticle, getSectionSlugs, getSectionWithArticles } from "@/lib/data/public"

export async function generateStaticParams() {
  const slugs = await getSectionSlugs().catch(() => [])
  return (slugs.length > 0 ? slugs : ["_"]).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/bolimlar/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const data = await getSectionWithArticles(slug)
  if (!data) return { title: "Boʻlim topilmadi", robots: { index: false } }
  return {
    title: data.section.title,
    description: data.section.description,
    alternates: { canonical: `/bolimlar/${slug}` },
  }
}

export default async function SectionPage({ params }: PageProps<"/bolimlar/[slug]">) {
  const { slug } = await params
  const data = await getSectionWithArticles(slug)
  if (!data) notFound()

  // "Maslahatlar" is shown as plain text on the page itself, not as a list of article links.
  const inline =
    slug === "maslahatlar"
      ? (await Promise.all(data.articles.map((a) => getArticle(a.slug))))
          .filter((x) => x !== null)
          .map((x) => x.article)
      : []

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Boʻlimlar", href: "/bolimlar" }, { label: data.section.title }]}
      />
      <PageIntro title={data.section.title} description={data.section.description} />
      {slug === "grant" && <GrantContacts />}
      {slug === "assignment-yozish" && <AssignmentBriefs />}
      {inline.length > 0 ? (
        <div className="space-y-12">
          {inline.map((article) => (
            <TipCards key={article.id} title={article.title} html={article.content_html} />
          ))}
        </div>
      ) : slug === "foydali-kanallar" ? (
        <TelegramChannels />
      ) : data.articles.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="Bu boʻlimda hali maqola yoʻq"
          description="Tez orada qoʻshiladi."
        />
      ) : (
        <ArticleList articles={data.articles} />
      )}
    </>
  )
}
