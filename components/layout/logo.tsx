import Link from "next/link"
import { NotebookPen } from "lucide-react"

export function Logo() {
  return (
    <Link
      href="/"
      className="focus-visible:ring-ring flex items-center gap-2 rounded-md font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none"
    >
      <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-lg">
        <NotebookPen className="size-4" aria-hidden />
      </span>
      <span>HelperNote</span>
    </Link>
  )
}
