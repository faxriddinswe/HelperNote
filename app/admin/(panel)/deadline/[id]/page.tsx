import { notFound } from "next/navigation"

import { PageHeader } from "@/components/admin/page-header"
import { DeadlineForm, type DeadlineFormInitial } from "@/components/admin/forms/deadline-form"
import { isoToTashkentLocal } from "@/lib/datetime"
import { createClient } from "@/lib/supabase/server"
import type { DeadlineValues } from "@/lib/validation/content"

export const metadata = { title: "Deadlineni tahrirlash" }

export default async function EditDeadlinePage({ params }: PageProps<"/admin/deadline/[id]">) {
  const { id } = await params
  const supabase = await createClient()
  const [{ data: deadline }, { data: subjects }] = await Promise.all([
    supabase
      .from("deadlines")
      .select("id, title, description, date, type, subject_id")
      .eq("id", id)
      .maybeSingle(),
    supabase.from("subjects").select("id, name").order("name"),
  ])
  if (!deadline) notFound()

  const initial: DeadlineFormInitial = {
    ...deadline,
    date: isoToTashkentLocal(deadline.date),
    type: deadline.type as DeadlineValues["type"],
  }

  return (
    <div className="space-y-8">
      <PageHeader title="Deadlineni tahrirlash" description={deadline.title} />
      <DeadlineForm initial={initial} subjects={subjects ?? []} />
    </div>
  )
}
