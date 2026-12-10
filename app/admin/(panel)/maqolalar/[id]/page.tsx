import { notFound } from "next/navigation"

import { ArticleForm } from "@/components/admin/forms/article-form"
import { PageHeader } from "@/components/admin/page-header"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Maqolani tahrirlash" }

export default async function EditArticlePage({ params }: PageProps<"/admin/maqolalar/[id]">) {
  const { id } = await params
  const supabase = await createClient()
  const [{ data: article }, { data: sections }] = await Promise.all([
    supabase
      .from("articles")
      .select(
        "id, section_id, title, slug, excerpt, cover_image_url, content, content_html, is_published, sort_order",
      )
      .eq("id", id)
      .maybeSingle(),
    supabase.from("sections").select("id, title").order("sort_order"),
  ])
  if (!article) notFound()

  return (
    <div className="space-y-8">
      <PageHeader title="Maqolani tahrirlash" description={article.title} />
      <ArticleForm
        initial={{ ...article, content: article.content as Record<string, unknown> }}
        sections={sections ?? []}
      />
    </div>
  )
}
