import { connection } from "next/server"

import { PageHeader } from "@/components/admin/page-header"
import { TrackForm } from "@/components/admin/forms/track-form"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Yangi yoʻnalish" }

export default async function NewTrackPage() {
  await connection()
  const supabase = await createClient()
  const { data } = await supabase
    .from("tracks")
    .select("id, title")
    .is("parent_id", null)
    .order("sort_order")

  return (
    <div className="space-y-8">
      <PageHeader title="Yangi yoʻnalish" />
      <TrackForm parents={data ?? []} />
    </div>
  )
}
