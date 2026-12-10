import { Loader2 } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"

export function FormFooter({
  saving,
  cancelHref,
  extra,
  saveLabel = "Saqlash",
}: {
  saving: boolean
  cancelHref: string
  extra?: ReactNode
  saveLabel?: string
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t pt-6">
      <Button type="submit" disabled={saving}>
        {saving && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {saveLabel}
      </Button>
      <Button type="button" variant="ghost" asChild>
        <Link href={cancelHref}>Bekor qilish</Link>
      </Button>
      {extra && <div className="ml-auto">{extra}</div>}
    </div>
  )
}
