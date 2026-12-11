import { ArrowUpRight } from "lucide-react"

type Channel = { url: string }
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
  { title: "Foydali videolar", channels: [] },
  {
    title: "Boshqa foydali kanallar",
    channels: ["python_pdp_2026", "yusupovblogs", "PythonMP_2025", "academind1js"].map(
      (handle) => ({ url: `https://t.me/${handle}` }),
    ),
  },
]

function TelegramIcon({ className }: { className?: string }) {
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
        <section key={group.title} aria-label={group.title}>
          <h2 className="mb-4 text-xl font-semibold">{group.title}</h2>
          {group.channels.length === 0 ? (
            <p className="text-muted-foreground bg-card rounded-2xl border p-5 text-sm">
              Tez orada qoʻshiladi.
            </p>
          ) : (
            <ol className="bg-card divide-y rounded-2xl border">
              {group.channels.map((channel, i) => {
                const handle = channel.url.replace("https://t.me/", "")
                return (
                  <li key={channel.url}>
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-4 p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
                    >
                      <span className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium tabular-nums">
                        {i + 1}
                      </span>
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#229ED9] text-white">
                        <TelegramIcon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium">@{handle}</span>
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
