import { notFound } from "next/navigation"

import { PageHeader } from "@/components/admin/page-header"
import { SectionForm } from "@/components/admin/forms/section-form"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Boʻlimni tahrirlash" }

export default async function EditSectionPage({ params }: PageProps<"/admin/bolimlar/[id]">) {
  const { id } = await params
  const supabase = await createClient()
  const { data: section } = await supabase
    .from("sections")
    .select("id, title, slug, description, icon, sort_order")
    .eq("id", id)
    .maybeSingle()
  if (!section) notFound()

  return (
    <div className="space-y-8">
      <PageHeader title="Boʻlimni tahrirlash" description={section.title} />
      <SectionForm initial={section} />
    </div>
  )
}
