"use client"

import { ArrowLeft } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef } from "react"

/** Parent page used when the visitor opened this page directly (no history to go back to). */
function parentPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean)
  if (parts.length <= 1 || parts[0] === "maqola") return "/"
  return `/${parts.slice(0, -1).join("/")}`
}

/** "Ortga" button shown on every page except the home page. */
export function BackButton() {
  const pathname = usePathname()
  const router = useRouter()
  // Counts pages visited inside the site; more than one means "back" stays on the site.
  const visited = useRef(0)
  useEffect(() => {
    visited.current += 1
  }, [pathname])
  if (pathname === "/") return null

  function goBack() {
    if (visited.current > 1) router.back()
    else router.push(parentPath(pathname))
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className="glass text-muted-foreground hover:text-foreground hover:border-primary/40 focus-visible:ring-ring mb-5 inline-flex h-10 items-center gap-2 rounded-full border pr-4 pl-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <ArrowLeft className="size-4" aria-hidden />
      Ortga
    </button>
  )
}
