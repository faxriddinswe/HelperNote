import { ArrowLeft, ArrowRight, Clock, RefreshCw } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { RichContent } from "@/components/content/rich-content"
import { Toc } from "@/components/content/toc"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { getArticle, getArticleSlugs } from "@/lib/data/public"
import { formatDate, readingMinutes } from "@/lib/format"
import { withHeadingIds } from "@/lib/rich-text"

export async function generateStaticParams() {
  const slugs = await getArticleSlugs().catch(() => [])
  return (slugs.length > 0 ? slugs : ["_"]).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/maqola/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const data = await getArticle(slug)
  if (!data) return { title: "Maqola topilmadi", robots: { index: false } }

  const { article } = data
  return {
    title: article.title,
    description: article.excerpt || undefined,
    alternates: { canonical: `/maqola/${slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt || undefined,
      publishedTime: article.published_at ?? undefined,
      modifiedTime: article.updated_at,
    },
  }
}

export default async function ArticlePage({ params }: PageProps<"/maqola/[slug]">) {
  const { slug } = await params
  const data = await getArticle(slug)
  if (!data) notFound()

  const { article, section, prev, next } = data
  const { html, toc } = withHeadingIds(article.content_html)

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14">
      <article className="min-w-0">
        <Breadcrumbs
          items={[
            { label: "Boʻlimlar", href: "/bolimlar" },
            { label: section.title, href: `/bolimlar/${section.slug}` },
            { label: article.title },
          ]}
        />
        <header className="mb-8 space-y-4">
          <h1 className="text-3xl font-semibold sm:text-4xl">{article.title}</h1>
          {article.excerpt && <p className="text-muted-foreground text-lg">{article.excerpt}</p>}
          <p className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden />
              {readingMinutes(article.content_html)} daqiqa oʻqish
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="size-4" aria-hidden />
              Yangilangan:{" "}
              <time dateTime={article.updated_at}>{formatDate(article.updated_at)}</time>
            </span>
          </p>
        </header>

        {article.cover_image_url && (
          <Image
            src={article.cover_image_url}
            alt=""
            width={1200}
            height={630}
            priority
            sizes="(min-width: 1024px) 720px, 100vw"
            className="mb-8 aspect-[1200/630] w-full rounded-2xl border object-cover"
          />
        )}

        <div className="lg:hidden">
          <Toc items={toc} variant="mobile" />
        </div>
        <RichContent html={html} />

        {(prev || next) && (
          <nav
            aria-label="Boshqa maqolalar"
            className="mt-14 grid gap-3 border-t pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/maqola/${prev.slug}`}
                className="group hover:border-primary/40 focus-visible:ring-ring rounded-xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <ArrowLeft className="size-3.5" aria-hidden />
                  Oldingi
                </span>
                <span className="mt-1 block font-medium">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/maqola/${next.slug}`}
                className="group hover:border-primary/40 focus-visible:ring-ring rounded-xl border p-4 text-right transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <span className="text-muted-foreground flex items-center justify-end gap-1.5 text-xs">
                  Keyingi
                  <ArrowRight className="size-3.5" aria-hidden />
                </span>
                <span className="mt-1 block font-medium">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </article>

      <aside className="hidden lg:block">
        <Toc items={toc} variant="desktop" />
      </aside>
    </div>
  )
}
