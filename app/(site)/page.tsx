import { ArrowRight, ArrowUpRight, Send } from "lucide-react"
import Link from "next/link"

import { Reveal } from "@/components/content/reveal"
import { CHANNEL_COUNT } from "@/components/content/telegram-channels"
import { NamedIcon } from "@/components/shared/named-icon"
import { getSections, getSubjects, getTopTracks } from "@/lib/data/public"
import { cn } from "@/lib/utils"

const TENGDOSH_URL = "https://t.me/PDP_tengdosh_ustoz_1kurs"

const CARD =
  "group glass shadow-soft hover:border-primary/40 focus-visible:ring-ring relative flex flex-col overflow-hidden rounded-3xl border transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"

export default async function HomePage() {
  const [sections, tracks, subjects] = await Promise.all([
    getSections(),
    getTopTracks(),
    getSubjects(),
  ])
  const articleTotal = sections.reduce((n, s) => n + s.articleCount, 0)
  const stats = [
    { value: subjects.length, label: "fan · 2 semestr" },
    { value: tracks.length, label: "yoʻnalish · 2-kursdan" },
    { value: articleTotal, label: "maqola: assignment, grant, maslahat" },
    { value: CHANNEL_COUNT, label: "kanal va video manba" },
  ]

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* Hero */}
      <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-7">
          <p className="glass text-muted-foreground inline-flex max-w-full items-center gap-2 rounded-full border py-1 pr-4 pl-1 text-sm">
            <span className="bg-brand shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium whitespace-nowrap text-white">
              2026–2027
            </span>
            PDP University 1-kurs talabalari uchun
          </p>
          <h1 className="text-[2.1rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-7xl sm:leading-[1.02]">
            Universitetdagi birinchi yilingiz uchun{" "}
            <span className="text-brand">aniq yoʻl xaritasi</span>
          </h1>
          <p className="text-muted-foreground max-w-xl text-lg sm:text-xl">
            Fanlar, assignmentlar, grantlar va yoʻnalishlar haqidagi hamma narsa — bitta joyda,
            tartibli va tushunarli.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/roadmap"
              className="bg-foreground text-background focus-visible:ring-ring inline-flex h-12 items-center gap-2 rounded-xl px-6 font-medium transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
            >
              Roadmapni koʻrish <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/bolimlar"
              className="glass hover:border-primary/40 focus-visible:ring-ring inline-flex h-12 items-center rounded-xl border px-6 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              Boʻlimlarni ochish
            </Link>
          </div>
        </div>

        {/* Decorative preview cards */}
        <div aria-hidden className="relative hidden h-[26rem] lg:block">
          <div className="glass shadow-soft absolute top-4 right-0 w-[26rem] -rotate-3 rounded-3xl border p-5">
            <div className="text-muted-foreground flex justify-between font-mono text-xs">
              <span>Yoʻl xaritasi</span>
              <span>1 → 2-kurs</span>
            </div>
            <div className="bg-brand mt-4 rounded-xl py-3 text-center font-medium text-white">
              1-kurs
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
              {tracks.slice(0, 4).map((t) => (
                <span key={t.id} className="bg-card rounded-lg border px-3 py-2">
                  {t.title}
                </span>
              ))}
            </div>
          </div>
          <div className="glass shadow-soft absolute bottom-0 left-0 w-72 rotate-2 rounded-3xl border p-5">
            <p className="text-muted-foreground text-xs">Grant · EduMetric</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight">
              100 <span className="text-muted-foreground text-sm font-normal">ballik tizim</span>
            </p>
            <div className="mt-4 flex h-1.5 gap-1 overflow-hidden rounded-full">
              <span className="bg-primary w-[40%] rounded-full" />
              <span className="bg-brand-to w-[20%] rounded-full" />
              <span className="bg-foreground w-[10%] rounded-full" />
              <span className="bg-muted flex-1 rounded-full" />
            </div>
            <div className="text-muted-foreground mt-3 flex justify-between text-xs">
              <span>Akademik 40</span>
              <span>Davomat 20</span>
              <span>Sertifikat 10</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Raqamlarda" className="grid grid-cols-2 gap-3 lg:-mt-12 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass shadow-soft rounded-3xl border p-5 sm:p-6">
            <p className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
              {s.value}
            </p>
            <p className="text-muted-foreground mt-2 text-sm">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Bento sections */}
      <section aria-labelledby="sections-heading" className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow">Boʻlimlar</p>
            <h2 id="sections-heading" className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Kerakli hamma narsa — bir qarashda
            </h2>
          </div>
          <Link
            href="/bolimlar"
            className="text-primary-text hidden shrink-0 text-sm hover:underline sm:block"
          >
            Barcha boʻlimlar →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="sm:col-span-2 lg:row-span-3">
            <Link href="/fanlar" className={cn(CARD, "h-full gap-6 p-7")}>
              <div className="bg-brand pointer-events-none absolute -top-24 -right-24 size-64 rounded-full opacity-15 blur-3xl" />
              <span className="bg-primary-soft text-primary-text flex size-12 items-center justify-center rounded-2xl">
                <NamedIcon name="book-open" className="size-6" aria-hidden />
              </span>
              <div className="space-y-2">
                <h3 className="text-3xl font-semibold tracking-tight">Fanlar</h3>
                <p className="text-muted-foreground">
                  1- va 2-semestr fanlari, darslar va materiallar.
                </p>
              </div>
              <div className="mt-2 flex-1 space-y-5">
                {[1, 2].map((sem) => (
                  <div key={sem}>
                    <p className="text-muted-foreground mb-1 font-mono text-xs tracking-[0.14em] uppercase">
                      {sem}-semestr
                    </p>
                    <ol className="divide-y">
                      {subjects
                        .filter((s) => s.semester === sem)
                        .map((s, i) => (
                          <li key={s.id} className="flex items-center gap-3 py-2.5">
                            <span className="text-muted-foreground w-5 font-mono text-xs tabular-nums">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="font-medium">{s.name}</span>
                          </li>
                        ))}
                    </ol>
                  </div>
                ))}
              </div>
              <span className="text-primary-text text-sm">Barcha fanlar →</span>
            </Link>
          </Reveal>

          <Reveal className="sm:col-span-2" delay={0.05}>
            <Link href="/roadmap" className={cn(CARD, "h-full gap-5 p-7")}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-2xl font-semibold tracking-tight">Roadmaps</h3>
                <span className="bg-success-soft text-success-text rounded-full px-3 py-1 text-xs font-medium">
                  {tracks.length} yoʻnalish
                </span>
              </div>
              <p className="text-muted-foreground">
                Frontend, Backend, AI va boshqa yoʻnalishlar uchun yoʻl xaritalari.
              </p>
              <ul className="mt-auto flex flex-wrap gap-2">
                {tracks.map((t) => (
                  <li key={t.id} className="bg-card rounded-full border px-3 py-1 text-sm">
                    {t.title}
                  </li>
                ))}
              </ul>
            </Link>
          </Reveal>

          {sections.map((section, i) => (
            <Reveal key={section.id} delay={(i + 2) * 0.05}>
              <Link href={`/bolimlar/${section.slug}`} className={cn(CARD, "h-full gap-5 p-6")}>
                <div className="flex items-start justify-between">
                  <span className="bg-primary-soft text-primary-text flex size-11 items-center justify-center rounded-2xl">
                    <NamedIcon name={section.icon} className="size-5" aria-hidden />
                  </span>
                  <ArrowUpRight
                    className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold tracking-tight">{section.title}</h3>
                  <p className="text-muted-foreground line-clamp-3 text-sm">
                    {section.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tracks */}
      <section aria-labelledby="roadmap-heading" className="space-y-8">
        <div className="space-y-2">
          <p className="eyebrow">Yoʻnalishlar</p>
          <h2 id="roadmap-heading" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            2-kursdan oʻz yoʻlingizni tanlang
          </h2>
          <p className="text-muted-foreground text-lg">
            1-kursdan keyin {tracks.length} yoʻnalishdan birini tanlab, bosqichma-bosqich
            oʻrganasiz.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track, i) => (
            <li key={track.id}>
              <Reveal delay={i * 0.05} className="h-full">
                <Link href={`/roadmap/${track.slug}`} className={cn(CARD, "h-full gap-4 p-6")}>
                  <span className="text-muted-foreground font-mono text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="bg-brand flex size-14 items-center justify-center rounded-2xl text-white shadow-md">
                    <NamedIcon name={track.icon} className="size-6" aria-hidden />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight">{track.title}</h3>
                  <p className="text-muted-foreground line-clamp-3 text-sm">{track.description}</p>
                  <span className="text-primary-text mt-auto pt-2 text-sm">Roadmapni ochish →</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section
        aria-labelledby="telegram-cta"
        className="glass relative flex flex-col items-start gap-6 overflow-hidden rounded-[2rem] border p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12"
      >
        <div className="bg-brand-to pointer-events-none absolute -bottom-20 -left-16 size-72 rounded-full opacity-15 blur-3xl" />
        <div className="relative max-w-xl space-y-3">
          <h2 id="telegram-cta" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Savolingiz bormi?
          </h2>
          <p className="text-muted-foreground text-lg">
            Savollar uchun 1-kurslar guruhiga qoʻshiling — „Tengdosh ustoz“ guruhida savol-javob va
            resurslar bor.
          </p>
        </div>
        <a
          href={TENGDOSH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand focus-visible:ring-ring relative inline-flex h-12 shrink-0 items-center gap-2 rounded-xl px-6 font-medium whitespace-nowrap text-white shadow-md transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
        >
          <Send className="size-4" aria-hidden />
          Guruhga qoʻshilish
        </a>
      </section>
    </div>
  )
}
