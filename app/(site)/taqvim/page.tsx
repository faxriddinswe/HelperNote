import type { Metadata } from "next"
import Image from "next/image"

import { DeadlineCalendar } from "@/components/content/deadline-calendar"
import { PageIntro } from "@/components/content/page-intro"
import { getDeadlines } from "@/lib/data/public"

export const metadata: Metadata = {
  title: "Taqvim",
  description: "Imtihonlar va topshiriq muddatlari: qancha vaqt qolganini koʻring.",
  alternates: { canonical: "/taqvim" },
}

type Period = { label: string; dates: string }

/** Read from the official 2026-2027 academic calendar image (public/academic-calendar.jpg). */
const PERIODS: { title: string; items: Period[] }[] = [
  {
    title: "Oʻqish haftalari",
    items: [
      { label: "Tanishuv haftasi", dates: "28.09.2026 – 2.10.2026" },
      { label: "I-semestr oʻqish", dates: "5.10.2026 – 25.12.2026" },
      { label: "I-semestr (yanvar)", dates: "11.01.2027 – 29.01.2027" },
      { label: "II-semestr oʻqish", dates: "22.02.2027 – 4.06.2027" },
    ],
  },
  {
    title: "Imtihon kunlari",
    items: [
      { label: "I-semestr imtihon haftalari", dates: "1.02.2027 – 12.02.2027" },
      { label: "II-semestr imtihon haftalari", dates: "7.06.2027 – 2.07.2027" },
    ],
  },
  {
    title: "Tanlov haftasi",
    items: [{ label: "Tanlov haftasi", dates: "15.02.2027 – 19.02.2027" }],
  },
  {
    title: "Taʼtil kunlari",
    items: [
      { label: "Qishki taʼtil", dates: "28.12.2026 – 10.01.2027" },
      { label: "Yozgi taʼtil", dates: "5.07.2027 – 26.09.2027" },
    ],
  },
  {
    title: "Alohida dam olish kunlari",
    items: [
      { label: "Dam olish kuni", dates: "8.12.2026" },
      { label: "Dam olish kuni", dates: "8.03.2027" },
      { label: "Kutilayotgan bayram kunlari", dates: "9.03.2027 – 10.03.2027" },
      { label: "Dam olish kuni", dates: "22.03.2027" },
      { label: "Dam olish kuni", dates: "29.04.2027" },
      { label: "Kutilayotgan bayram kuni", dates: "17.05.2027" },
    ],
  },
]

export default async function CalendarPage() {
  const deadlines = await getDeadlines()

  return (
    <>
      <PageIntro
        title="Taqvim"
        description="Imtihonlar va topshiriq muddatlari. Vaqt Toshkent boʻyicha."
      />
      <a href="/academic-calendar.jpg" target="_blank" rel="noopener noreferrer">
        <Image
          src="/academic-calendar.jpg"
          alt="2026-2027 oʻquv yili akademik kalendari"
          width={1280}
          height={701}
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="mb-10 h-auto w-full max-w-5xl rounded-xl border bg-white"
        />
      </a>

      <div className="mb-12 grid max-w-5xl gap-6 sm:grid-cols-2">
        {PERIODS.map((group) => (
          <section key={group.title} className="bg-card rounded-xl border p-5">
            <h2 className="mb-3 text-lg font-semibold">{group.title}</h2>
            <ul className="space-y-2 text-sm">
              {group.items.map((item) => (
                <li
                  key={item.label + item.dates}
                  className="flex flex-wrap justify-between gap-x-4 gap-y-1"
                >
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium">{item.dates}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="max-w-3xl">
        <DeadlineCalendar deadlines={deadlines} />
      </div>
    </>
  )
}
