import { PageHeader } from "@/components/admin/page-header"
import { SettingsForm } from "@/components/admin/forms/settings-form"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Sozlamalar" }

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data } = await supabase.from("settings").select("key, value")
  const map = new Map((data ?? []).map((row) => [row.key, row.value]))
  const text = (key: string) => (typeof map.get(key) === "string" ? (map.get(key) as string) : "")

  return (
    <div className="space-y-8">
      <PageHeader title="Sozlamalar" description="Umumiy sayt sozlamalari." />
      <SettingsForm
        initial={{
          telegram_group_url: text("telegram_group_url"),
          site_description: text("site_description"),
        }}
      />
    </div>
  )
}
