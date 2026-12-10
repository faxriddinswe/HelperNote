import { PageHeader } from "@/components/admin/page-header"
import { SubjectForm } from "@/components/admin/forms/subject-form"

export const metadata = { title: "Yangi fan" }

export default function NewSubjectPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Yangi fan" description="Saqlagandan keyin resurslar qoʻshish mumkin." />
      <SubjectForm />
    </div>
  )
}
