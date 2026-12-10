import { PageHeader } from "@/components/admin/page-header"
import { DeadlineForm } from "@/components/admin/forms/deadline-form"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Yangi deadline" }

export default async function NewDeadlinePage() {
  const supabase = await createClient()
  const { data: subjects } = await supabase.from("subjects").select("id, name").order("name")

  return (
    <div className="space-y-8">
      <PageHeader title="Yangi deadline" />
      <DeadlineForm subjects={subjects ?? []} />
    </div>
  )
}
