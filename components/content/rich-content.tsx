import { cn } from "@/lib/utils"

/** Renders HTML from the database. It is sanitized on the server in lib/data/public.ts. */
export function RichContent({ html, className }: { html: string; className?: string }) {
  if (!html.trim()) return null
  return (
    <div className={cn("rich-content", className)} dangerouslySetInnerHTML={{ __html: html }} />
  )
}
