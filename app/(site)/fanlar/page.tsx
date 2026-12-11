import { ArrowUpRight, GraduationCap } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { PageIntro } from "@/components/content/page-intro"
import { EmptyState } from "@/components/shared/empty-state"
import { getSubjects } from "@/lib/data/public"

export const metadata: Metadata = {
  title: "Fanlar",
  description: "Foundation fanlari: imtihon formati, asosiy mavzular va maslahatlar.",
}

export default async function SubjectsPage() {
  const subjects = await getSubjects()
  const semesters = [1, 2].map((semester) => ({
    semester,
    items: subjects.filter((subject) => subject.semester === semester),
  }))

  return (
    <>
      <PageIntro title="Fanlar" description="Foundation (1-kurs) fanlari semestr boʻyicha." />
      {subjects.length === 0 ? (
        <EmptyState icon={GraduationCap} title="Fanlar tez orada qoʻshiladi" />
      ) : (
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-6">
          {semesters
            .filter(({ items }) => items.length > 0)
            .map(({ semester, items }) => (
              <section
                key={semester}
                aria-labelledby={`semester-${semester}`}
                className="space-y-4"
              >
                <h2 id={`semester-${semester}`} className="text-xl font-semibold">
                  {semester}-semestr
                </h2>
                <ul className="grid gap-3">
                  {items.map((subject) => (
                    <li key={subject.id}>
                      <Link
                        href={`/fanlar/${subject.slug}`}
                        className="group bg-card shadow-soft hover:border-primary/40 focus-visible:ring-ring flex h-full items-start justify-between gap-3 rounded-2xl border p-5 transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
                      >
                        <span className="space-y-1">
                          <span className="block font-medium">{subject.name}</span>
                          {subject.credits !== null && (
                            <span className="text-muted-foreground block text-sm">
                              {subject.credits} kredit
                            </span>
                          )}
                        </span>
                        <ArrowUpRight
                          className="text-muted-foreground size-4 shrink-0"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
        </div>
      )}
    </>
  )
}
