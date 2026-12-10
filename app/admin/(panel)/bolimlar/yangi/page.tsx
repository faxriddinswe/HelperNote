import { PageHeader } from "@/components/admin/page-header"
import { SectionForm } from "@/components/admin/forms/section-form"

export const metadata = { title: "Yangi boʻlim" }

export default function NewSectionPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Yangi boʻlim" />
      <SectionForm />
    </div>
  )
}
