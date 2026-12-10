import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"

export function TelegramCta({ url }: { url: string }) {
  if (!url) return null

  return (
    <section
      aria-labelledby="telegram-cta"
      className="bg-primary-soft flex flex-col items-start gap-5 rounded-3xl border p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10"
    >
      <div className="max-w-xl space-y-2">
        <h2 id="telegram-cta" className="text-2xl font-semibold">
          Savolingiz bormi?
        </h2>
        <p className="text-muted-foreground">
          Talabalar guruhiga qoʻshiling: savol bering, tajriba almashing va yangiliklardan xabardor
          boʻling.
        </p>
      </div>
      <Button size="lg" asChild>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Send className="size-4" aria-hidden />
          Telegram guruhga qoʻshilish
        </a>
      </Button>
    </section>
  )
}
