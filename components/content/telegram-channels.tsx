import { ArrowUpRight, Globe } from "lucide-react"

type Channel = { url: string; title?: string; kind?: "youtube" | "web" }
type Group = { title: string; channels: Channel[] }

// Telegram channels, bots and contacts, grouped by topic. Add new groups here.
const GROUPS: Group[] = [
  {
    title: "PDP universiteti kanallari",
    channels: [
      "PDPU_AcademicAffairs",
      "PDPStudentSupportBot",
      "timetableforpdpstudentsbot",
      "studentaffairspdpu",
      "pdpuniversity",
      "pdpcareers",
      "STUDENTS_PDP",
      "PDP_STUDENT_SUPPORT_BOT",
      "JiemuratMambetkarimov",
      "pdpunicorn",
      "pdp_admission_25_26",
      "pdpecosystem",
      "OdilbekMirzayev",
    ].map((handle) => ({ url: `https://t.me/${handle}` })),
  },
  {
    title: "Foydali videolar",
    channels: [
      {
        url: "https://www.youtube.com/playlist?list=PLwsopmzfbOn9Lw5D7a26THpBDgAma1Sus",
        title: "Dasturlash asoslari (pleylist)",
        kind: "youtube",
      },
      {
        url: "https://www.youtube.com/playlist?list=PLpDyZ4xZcDg_aAzP6pDD1PRsYCSdheveS",
        title: "HTML’da dasturlash — Ulugbek Samigjonov",
        kind: "youtube",
      },
      {
        url: "https://www.youtube.com/playlist?list=PLpDyZ4xZcDg_gyII__1jtnE2FEgqpfJU8",
        title: "CSS — Ulugbek Samigjonov",
        kind: "youtube",
      },
      {
        url: "https://www.youtube.com/playlist?list=PLQWSb1rBptoImPOdw7t_Etng3gwLgXGEB",
        title: "0 dan NodeJS va JavaScript — Saud Cyber",
        kind: "youtube",
      },
      {
        url: "https://sammi.academy/",
        title: "Sammi Academy — IT va dasturlash kurslari",
        kind: "web",
      },
    ],
  },
  {
    title: "Boshqa foydali kanallar",
    channels: [
      ...["python_pdp_2026", "yusupovblogs", "PythonMP_2025", "academind1js"].map((handle) => ({
        url: `https://t.me/${handle}`,
      })),
      {
        url: "https://t.me/PDP_tengdosh_ustoz_1kurs",
        title: "Tengdosh ustoz: 1-kurslar guruhi (savol-javob va foydali manbalar)",
      },
    ],
  },
]

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  )
}

export const CHANNEL_COUNT = GROUPS.reduce((n, g) => n + g.channels.length, 0)

export function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M9.78 15.17 9.6 19.6c.5 0 .72-.22.98-.47l2.35-2.25 4.87 3.57c.89.5 1.52.24 1.76-.82l3.2-15c.3-1.36-.49-1.9-1.36-1.57L1.6 10.3c-1.3.5-1.28 1.23-.22 1.55l4.8 1.5L17.3 6.3c.52-.35 1-.16.6.2z" />
    </svg>
  )
}

export function TelegramChannels() {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-3 lg:gap-6">
      {GROUPS.map((group) => (
        <section key={group.title} aria-label={group.title} className="min-w-0">
          <h2 className="mb-4 text-xl font-semibold">{group.title}</h2>
          {group.channels.length === 0 ? (
            <p className="text-muted-foreground glass rounded-3xl border p-5 text-sm">
              Tez orada qoʻshiladi.
            </p>
          ) : (
            <ol className="glass divide-y rounded-3xl border">
              {group.channels.map((channel, i) => {
                const handle = channel.url.replace("https://t.me/", "")
                const label = channel.title ?? `@${handle}`
                const kindLabel =
                  channel.kind === "youtube"
                    ? "YouTube"
                    : channel.kind === "web"
                      ? "Veb-sayt"
                      : channel.title
                        ? "Telegram guruh"
                        : /bot$/i.test(handle)
                          ? "Telegram bot"
                          : "Telegram kanal"
                return (
                  <li key={channel.url}>
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-3 p-3 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset sm:gap-4 sm:p-4"
                    >
                      <span className="bg-muted text-muted-foreground flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums sm:size-8 sm:text-sm">
                        {i + 1}
                      </span>
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full text-white sm:size-9 ${
                          channel.kind === "youtube"
                            ? "bg-[#FF0000]"
                            : channel.kind === "web"
                              ? "bg-primary"
                              : "bg-[#229ED9]"
                        }`}
                      >
                        {channel.kind === "youtube" ? (
                          <YouTubeIcon className="size-5" />
                        ) : channel.kind === "web" ? (
                          <Globe className="size-5" aria-hidden />
                        ) : (
                          <TelegramIcon className="size-5" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1 text-sm font-medium [overflow-wrap:anywhere] sm:text-base">
                        {label}
                        <span className="text-muted-foreground block text-xs font-normal">
                          {kindLabel}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </a>
                  </li>
                )
              })}
            </ol>
          )}
        </section>
      ))}
    </div>
  )
}
