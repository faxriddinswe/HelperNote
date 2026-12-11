import { RichContent } from "@/components/content/rich-content"

interface Tip {
  number: string | null
  title: string
  body: string
}

/** Splits article HTML at each <h2>: text before the first one is the intro, the rest become tips. */
function splitTips(html: string): { intro: string; tips: Tip[] } {
  const parts = html.split(/<h2[^>]*>/i)
  const intro = parts[0].trim()
  const tips = parts.slice(1).map((part) => {
    const end = part.indexOf("</h2>")
    const heading = part
      .slice(0, end)
      .replace(/<[^>]+>/g, "")
      .trim()
    const match = /^(\d+)\.\s*(.*)$/.exec(heading)
    return {
      number: match ? match[1] : null,
      title: match ? match[2] : heading,
      body: part.slice(end + 5).trim(),
    }
  })
  return { intro, tips }
}

/** Renders an article as a stack of separate framed cards, one per <h2> section. */
export function TipCards({ title, html }: { title: string; html: string }) {
  const { intro, tips } = splitTips(html)
  return (
    <section className="space-y-5">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <RichContent html={intro} />}
      <ol className="grid gap-4 md:grid-cols-2">
        {tips.map((tip, i) => (
          <li
            key={i}
            className="glass shadow-soft relative flex flex-col gap-3 overflow-hidden rounded-3xl border p-6"
          >
            <div className="flex items-center gap-3">
              <span className="bg-brand flex size-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-semibold text-white shadow-sm">
                {tip.number ?? i + 1}
              </span>
              <h3 className="text-lg leading-snug font-semibold tracking-tight">{tip.title}</h3>
            </div>
            <div className="text-muted-foreground [&_strong]:text-foreground text-[0.95rem]">
              <RichContent html={tip.body} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
