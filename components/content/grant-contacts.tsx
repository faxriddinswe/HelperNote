import { ArrowUpRight } from "lucide-react"

import { TelegramIcon } from "@/components/content/telegram-channels"

const LINKS = [
  { handle: "PDPU_Unicorn", note: "Savollar va rasmiy maʼlumot uchun yozing" },
  { handle: "pdpunicorn", note: "Rasmiy kanal: yangiliklarni kuzating" },
  { handle: "PDPU_AcademicAffairs", note: "Rasmiy kanal: yangiliklarni kuzating" },
]

export function GrantContacts() {
  return (
    <section aria-label="Rasmiy aloqa" className="glass mb-8 rounded-3xl border p-5">
      <h2 className="text-lg font-semibold">Rasmiy maʼlumot olish</h2>
      <p className="text-muted-foreground mt-1 text-sm">
        Grant shartlari va muddatlari oʻzgarib turadi. Aniq maʼlumot uchun quyidagilarga murojaat
        qiling va yangiliklarni kuzatib boring.
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
        {LINKS.map((l) => (
          <li key={l.handle} className="min-w-0">
            <a
              href={`https://t.me/${l.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group hover:bg-accent/50 focus-visible:ring-ring flex h-full items-start gap-3 rounded-xl border p-3 transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#229ED9] text-white">
                <TelegramIcon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">@{l.handle}</span>
                <span className="text-muted-foreground block text-xs">{l.note}</span>
              </span>
              <ArrowUpRight className="text-muted-foreground size-4 shrink-0" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
