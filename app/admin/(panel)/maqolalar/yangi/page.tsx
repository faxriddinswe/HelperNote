import { FolderTree } from "lucide-react"
import Link from "next/link"

import { ArticleForm } from "@/components/admin/forms/article-form"
import { PageHeader } from "@/components/admin/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Yangi maqola" }

export default async function NewArticlePage() {
  const supabase = await createClient()
  const { data: sections } = await supabase.from("sections").select("id, title").order("sort_order")

  if (!sections || sections.length === 0) {
    return (
      <EmptyState
        icon={FolderTree}
        title="Avval boʻlim yarating"
        description="Maqola biror boʻlimga tegishli boʻlishi kerak."
        action={
          <Button asChild>
            <Link href="/admin/bolimlar/yangi">Boʻlim yaratish</Link>
          </Button>
        }
      />
    )
  }

  return (
    <div className="space-y-8">
      <PageHeader title="Yangi maqola" />
      <ArticleForm sections={sections} />
    </div>
  )
}
