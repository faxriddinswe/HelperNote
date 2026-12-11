"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import dynamic from "next/dynamic"

// Loaded on first open so cmdk + the Supabase client stay out of every page's initial bundle.
const CommandPalette = dynamic(() => import("./command-palette").then((m) => m.CommandPalette), {
  ssr: false,
})

interface SearchContextValue {
  openSearch: () => void
}

const SearchContext = createContext<SearchContextValue | null>(null)

export function useSearchPalette(): SearchContextValue {
  const value = useContext(SearchContext)
  if (!value) throw new Error("useSearchPalette must be used inside SearchProvider")
  return value
}

/** Owns the Ctrl/Cmd+K palette state and the global shortcut. */
export function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const openSearch = useCallback(() => {
    setLoaded(true)
    setOpen(true)
  }, [])
  const value = useMemo(() => ({ openSearch }), [openSearch])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setLoaded(true)
        setOpen((current) => !current)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <SearchContext.Provider value={value}>
      {children}
      {loaded && <CommandPalette open={open} onOpenChange={setOpen} />}
    </SearchContext.Provider>
  )
}
