import { Briefcase, Compass, Heart, Layers, Wrench } from "lucide-react"
import type { ReactNode } from "react"

import { TRACK_OVERVIEWS } from "@/lib/track-overviews"

function Card({
  icon,
  title,
  children,
  className = "",
}: {
  icon: ReactNode
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`glass shadow-soft space-y-3 rounded-3xl border p-6 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="bg-primary-soft text-primary-text flex size-9 items-center justify-center rounded-xl">
          {icon}
        </span>
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="text-muted-foreground space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden className="bg-brand mt-2.5 size-1.5 shrink-0 rounded-full" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Explains a track in plain words (what it is, where it is used, who it suits) before its roadmap. */
export function TrackOverview({ slug }: { slug: string }) {
  const o = TRACK_OVERVIEWS[slug]
  if (!o) return null

  return (
    <section aria-labelledby="overview-heading" className="mb-14 space-y-4">
      <div className="space-y-2">
        <p className="eyebrow">Tanishuv</p>
        <h2 id="overview-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Bu yoʻnalish nima haqida?
        </h2>
      </div>
      <Card icon={<Compass className="size-5" aria-hidden />} title="Bu nima?">
        <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">{o.what}</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card icon={<Layers className="size-5" aria-hidden />} title="Qayerda ishlatiladi?">
          <Bullets items={o.uses} />
        </Card>
        <Card icon={<Briefcase className="size-5" aria-hidden />} title="Kimlar uchun?">
          <p className="text-muted-foreground">{o.forWhom}</p>
        </Card>
        <Card icon={<Wrench className="size-5" aria-hidden />} title="Qanday koʻnikmalar kerak?">
          <Bullets items={o.skills} />
        </Card>
        <Card
          icon={<Heart className="size-5" aria-hidden />}
          title="Qiziqish bormi? Tanlang, agar…"
        >
          <Bullets items={o.interests} />
        </Card>
      </div>
    </section>
  )
}
