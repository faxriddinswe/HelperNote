"use client"

import { Button } from "@/components/ui/button"

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="text-destructive text-sm font-medium">Xatolik</p>
      <h1 className="mt-2 text-2xl font-semibold">Nimadir notoʻgʻri ketdi</h1>
      <p className="text-muted-foreground mt-3">Sahifani yuklab boʻlmadi. Qayta urinib koʻring.</p>
      <Button className="mt-6" onClick={reset}>
        Qayta urinish
      </Button>
    </div>
  )
}
