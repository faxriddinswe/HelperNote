import { ArrowUpRight, FolderOpen } from "lucide-react"

const BRIEFS_URL = "https://drive.google.com/drive/folders/1-V8JpaplDF4W3qQqS4nFyCVvAJ826Y9E"

/** Link to last year's assignment briefs (Google Drive folder), shown on the Assignment section. */
export function AssignmentBriefs() {
  return (
    <a
      href={BRIEFS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group glass shadow-soft hover:border-primary/40 focus-visible:ring-ring relative mb-8 flex items-center gap-5 overflow-hidden rounded-3xl border p-6 transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <span className="bg-brand flex size-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md">
        <FolderOpen className="size-7" aria-hidden />
      </span>
      <span className="min-w-0 flex-1 space-y-1">
        <span className="eyebrow block">Namuna</span>
        <span className="block text-xl font-semibold tracking-tight">
          Oʻtgan yilgi assignment brieflar
        </span>
        <span className="text-muted-foreground block text-sm">
          Assignment brieflar qanday boʻlishini oldindan koʻring. Joriy topshiriqlar farq qilishi
          mumkin: asosiy hujjat — mentoringiz bergan brief.
        </span>
      </span>
      <ArrowUpRight
        className="text-muted-foreground size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
      <span className="sr-only">(Google Drive, yangi oynada ochiladi)</span>
    </a>
  )
}
