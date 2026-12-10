import { notFound } from "next/navigation"

import { SubjectForm } from "@/components/admin/forms/subject-form"
import { SubjectResources, type ResourceRowData } from "@/components/admin/forms/subject-resources"
import { PageHeader } from "@/components/admin/page-header"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Fanni tahrirlash" }

export default async function EditSubjectPage({ params }: PageProps<"/admin/fanlar/[id]">) {
  const { id } = await params
  const supabase = await createClient()
  const [{ data: subject }, { data: resources }] = await Promise.all([
    supabase
      .from("subjects")
      .select(
        "id, name, slug, semester, credits, description, exam_format, key_topics, tips, is_published, sort_order",
      )
      .eq("id", id)
      .maybeSingle(),
    supabase
      .from("subject_resources")
      .select("id, title, url, type, note, sort_order")
      .eq("subject_id", id)
      .order("sort_order"),
  ])
  if (!subject) notFound()

  return (
    <div className="space-y-12">
      <div className="space-y-8">
        <PageHeader title="Fanni tahrirlash" description={subject.name} />
        <SubjectForm initial={subject} />
      </div>
      <SubjectResources subjectId={subject.id} resources={(resources ?? []) as ResourceRowData[]} />
    </div>
  )
}
