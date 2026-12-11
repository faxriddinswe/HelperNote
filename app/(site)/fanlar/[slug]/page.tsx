import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PageIntro } from "@/components/content/page-intro"
import { ResourceList } from "@/components/content/resource-list"
import { RichContent } from "@/components/content/rich-content"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { getSubject, getSubjectSlugs } from "@/lib/data/public"

export async function generateStaticParams() {
  const slugs = await getSubjectSlugs().catch(() => [])
  return (slugs.length > 0 ? slugs : ["_"]).map((slug) => ({ slug }))
}

function plainText(html: string, max = 160) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max)
}

export async function generateMetadata({ params }: PageProps<"/fanlar/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const data = await getSubject(slug)
  if (!data) return { title: "Fan topilmadi", robots: { index: false } }
  return {
    title: data.subject.name,
    description: plainText(data.subject.description) || undefined,
    alternates: { canonical: `/fanlar/${slug}` },
  }
}

export default async function SubjectPage({ params }: PageProps<"/fanlar/[slug]">) {
  const { slug } = await params
  const data = await getSubject(slug)
  if (!data) notFound()

  const { subject, resources } = data
  const sections = [
    { id: "exam", title: "Imtihon formati", html: subject.exam_format },
    { id: "topics", title: "Asosiy mavzular", html: subject.key_topics },
    { id: "tips", title: "Maslahatlar", html: subject.tips },
  ].filter((section) => section.html.trim())

  return (
    <div className="max-w-3xl">
      <Breadcrumbs items={[{ label: "Fanlar", href: "/fanlar" }, { label: subject.name }]} />
      <PageIntro title={subject.name}>
        <p className="text-muted-foreground text-sm">
          {subject.semester}-semestr
          {subject.credits !== null ? ` · ${subject.credits} kredit` : ""}
        </p>
      </PageIntro>

      <div className="space-y-12">
        <RichContent html={subject.description} />
        {!subject.description.trim() && sections.length === 0 && resources.length === 0 && (
          <p className="text-muted-foreground">Bu fan haqida maʼlumot tez orada qoʻshiladi.</p>
        )}
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={`${section.id}-heading`} className="space-y-4">
            <h2 id={`${section.id}-heading`} className="text-2xl font-semibold">
              {section.title}
            </h2>
            <RichContent html={section.html} />
          </section>
        ))}
        {resources.length > 0 && (
          <section aria-labelledby="resources-heading" className="space-y-4">
            <h2 id="resources-heading" className="text-2xl font-semibold">
              Resurslar
            </h2>
            <ResourceList resources={resources} />
          </section>
        )}
      </div>
    </div>
  )
}
