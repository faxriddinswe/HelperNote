import { ArrowUpRight, GraduationCap } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { PageIntro } from "@/components/content/page-intro"
import { EmptyState } from "@/components/shared/empty-state"
import { getSubjects } from "@/lib/data/public"

export const metadata: Metadata = {
  title: "Fanlar",
  description: "1-kurs fanlari: materiallar, darslar va foydali havolalar.",
}

export default async function SubjectsPage() {
  const subjects = await getSubjects()
  const semesters = [1, 2].map((semester) => ({
    semester,
    items: subjects.filter((subject) => subject.semester === semester),
  }))

  return (
    <>
      <PageIntro title="Fanlar" description="1-kurs fanlari semestr boʻyicha." />
      {subjects.length === 0 ? (
        <EmptyState icon={GraduationCap} title="Fanlar tez orada qoʻshiladi" />
      ) : (
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-6">
          {semesters
            .filter(({ items }) => items.length > 0)
            .map(({ semester, items }) => (
              <section key={semester} aria-labelledby={`semester-${semester}`}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl text-lg font-semibold">
                    {semester}
                  </span>
                  <div>
                    <h2 id={`semester-${semester}`} className="text-xl leading-tight font-semibold">
                      {semester}-semestr
                    </h2>
                    <p className="text-muted-foreground text-sm">{items.length} ta fan</p>
                  </div>
                </div>
                <ol className="bg-card shadow-soft divide-y overflow-hidden rounded-2xl border">
                  {items.map((subject, i) => (
                    <li key={subject.id}>
                      <Link
                        href={`/fanlar/${subject.slug}`}
                        className="group hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
                      >
                        <span className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium tabular-nums">
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{subject.name}</span>
                          {subject.credits !== null && (
                            <span className="text-muted-foreground block text-sm">
                              {subject.credits} kredit
                            </span>
                          )}
                        </span>
                        <ArrowUpRight
                          className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
        </div>
      )}
    </>
  )
}
