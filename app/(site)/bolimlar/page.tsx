import type { Metadata } from "next"

import { PageIntro } from "@/components/content/page-intro"
import { SectionCard } from "@/components/content/section-card"
import { getSections } from "@/lib/data/public"

export const metadata: Metadata = {
  title: "Boʻlimlar",
  description: "Assignment yozish, imtihonlar, grant, foydali kanallar va maslahatlar.",
}

export default async function SectionsPage() {
  const sections = await getSections()

  return (
    <>
      <PageIntro title="Boʻlimlar" description="Mavzular boʻyicha guruhlangan qoʻllanmalar." />
      {sections.length === 0 ? (
        <p className="text-muted-foreground">Boʻlimlar tez orada qoʻshiladi.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map(({ articleCount, ...section }) => (
            <SectionCard key={section.id} section={section} articleCount={articleCount} />
          ))}
        </div>
      )}
    </>
  )
}
