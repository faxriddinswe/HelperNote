import { cn } from "@/lib/utils"

/** Renders admin-authored HTML. It is sanitized on save (lib/sanitize.ts), never raw user input. */
export function RichContent({ html, className }: { html: string; className?: string }) {
  if (!html.trim()) return null
  return (
    <div className={cn("rich-content", className)} dangerouslySetInnerHTML={{ __html: html }} />
  )
}
