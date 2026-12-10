"use client"

import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSearchPalette } from "./search-provider"

/** Header search entry: full button with shortcut hint on desktop, icon on mobile. */
export function SearchTrigger() {
  const { openSearch } = useSearchPalette()
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={openSearch}
        className="text-muted-foreground hidden sm:inline-flex"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <Search className="size-4" aria-hidden />
        Qidirish
        <kbd className="bg-muted ml-4 rounded border px-1.5 font-mono text-[10px]">Ctrl K</kbd>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={openSearch}
        className="sm:hidden"
        aria-label="Qidirish"
      >
        <Search className="size-4" />
      </Button>
    </>
  )
}
