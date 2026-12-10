import type { Metadata } from "next"

import { DeadlineCalendar } from "@/components/content/deadline-calendar"
import { PageIntro } from "@/components/content/page-intro"
import { getDeadlines } from "@/lib/data/public"

export const metadata: Metadata = {
  title: "Taqvim",
  description: "Imtihonlar va topshiriq muddatlari: qancha vaqt qolganini koʻring.",
  alternates: { canonical: "/taqvim" },
}

export default async function CalendarPage() {
  const deadlines = await getDeadlines()

  return (
    <>
      <PageIntro
        title="Taqvim"
        description="Imtihonlar va topshiriq muddatlari. Vaqt Toshkent boʻyicha."
      />
      <div className="max-w-3xl">
        <DeadlineCalendar deadlines={deadlines} />
      </div>
    </>
  )
}
