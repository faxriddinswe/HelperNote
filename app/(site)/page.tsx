import { ArrowRight, Map } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/content/reveal"
import { SectionCard } from "@/components/content/section-card"
import { TelegramCta } from "@/components/content/telegram-cta"
import { Button } from "@/components/ui/button"
import { getSections, getSettings, getSubjects, getTopTracks } from "@/lib/data/public"
import { NamedIcon } from "@/components/shared/named-icon"

export default async function HomePage() {
  const [sections, tracks, settings, subjects] = await Promise.all([
    getSections(),
    getTopTracks(),
    getSettings(),
    getSubjects(),
  ])

  return (
    <div className="space-y-20">
      <section className="flex flex-col-reverse items-center gap-8 pt-6 pb-4 sm:pt-12 lg:flex-row lg:justify-between lg:gap-12">
        <div className="space-y-6">
          <p className="bg-card text-muted-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
            <span className="bg-success size-1.5 rounded-full" aria-hidden />
            PDP University 1-kurs talabalari uchun
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Universitetdagi birinchi yilingiz uchun{" "}
            <span className="text-primary-text">aniq yoʻl xaritasi</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Fanlar, assignment, grant va karyera yoʻnalishlari haqida kerakli hamma narsa bir joyda.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button size="lg" asChild>
              <Link href="/roadmap">
                <Map className="size-4" aria-hidden />
                Roadmapni koʻrish
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/bolimlar">
                Boʻlimlarni ochish
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
        <Image
          src="/pdp-logo.jpg"
          alt="PDP University logotipi"
          width={640}
          height={640}
          priority
          className="size-28 shrink-0 rounded-full shadow-lg sm:size-56 lg:size-72"
        />
      </section>

      <section aria-labelledby="sections-heading" className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 id="sections-heading" className="text-2xl font-semibold">
            Boʻlimlar
          </h2>
          <Link
            href="/bolimlar"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Hammasi
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: "/fanlar",
              section: {
                slug: "fanlar",
                title: "Fanlar",
                icon: "book-open",
                description: "1- va 2-semestr fanlari va ma'ruza materiallari.",
              },
            },
            {
              href: "/roadmap",
              section: {
                slug: "roadmap",
                title: "Roadmaps",
                icon: "map",
                description: "Frontend, Backend, AI va boshqa yoʻnalishlar uchun yoʻl xaritalari.",
              },
            },
          ].map(({ href, section }, index) => (
            <Reveal key={href} delay={index * 0.05}>
              <SectionCard
                section={section}
                href={href}
                footer={
                  href === "/fanlar" ? `${subjects.length} ta fan` : `${tracks.length} ta yoʻnalish`
                }
              />
            </Reveal>
          ))}
          {sections.map(({ articleCount, ...section }, index) => (
            <Reveal key={section.id} delay={(index + 2) * 0.05}>
              <SectionCard
                section={section}
                articleCount={articleCount}
                footer={
                  section.slug === "foydali-kanallar" || section.slug === "maslahatlar"
                    ? null
                    : undefined
                }
              />
            </Reveal>
          ))}
        </div>
      </section>

      <div>
        <section aria-labelledby="roadmap-heading" className="space-y-6">
          <div className="flex items-end justify-between">
            <h2 id="roadmap-heading" className="text-2xl font-semibold">
              Roadmaplar
            </h2>
            <Link
              href="/roadmap"
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              Hammasi
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {tracks.map((track) => {
              return (
                <li key={track.id}>
                  <Link
                    href={`/roadmap/${track.slug}`}
                    className="bg-card hover:border-primary/40 focus-visible:ring-ring flex h-full items-center gap-3 rounded-xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <span className="bg-primary-soft text-primary-text flex size-9 shrink-0 items-center justify-center rounded-lg">
                      <NamedIcon name={track.icon} className="size-4" aria-hidden />
                    </span>
                    <span className="font-medium">{track.title}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <TelegramCta url={settings.telegramUrl} />
    </div>
  )
}
