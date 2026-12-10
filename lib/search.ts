"use client"

import { useEffect, useState } from "react"

import { createClient } from "@/lib/supabase/client"
import type { SearchResult } from "@/types"

export const KIND_LABELS: Record<string, string> = {
  article: "Maqola",
  subject: "Fan",
  node: "Roadmap",
}

export interface SearchState {
  results: SearchResult[]
  /** True while a request for the current query is in flight. */
  loading: boolean
  error: boolean
  /** The query the current `results` belong to. */
  settledQuery: string
}

/** Debounced full-text + fuzzy search through the `search_content` RPC (anon, RLS-safe). */
export function useSearch(query: string, delay = 220): SearchState {
  const [state, setState] = useState<{
    results: SearchResult[]
    error: boolean
    settledQuery: string
  }>({
    results: [],
    error: false,
    settledQuery: "",
  })
  const trimmed = query.trim()

  useEffect(() => {
    if (trimmed.length < 2) return
    let cancelled = false
    const timer = window.setTimeout(async () => {
      const { data, error } = await createClient().rpc("search_content", {
        q: trimmed,
        max_results: 20,
      })
      if (cancelled) return
      setState({ results: error ? [] : (data ?? []), error: Boolean(error), settledQuery: trimmed })
    }, delay)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [trimmed, delay])

  const active = trimmed.length >= 2
  return {
    results: active ? state.results : [],
    error: active && state.error,
    loading: active && state.settledQuery !== trimmed,
    settledQuery: active ? state.settledQuery : "",
  }
}
