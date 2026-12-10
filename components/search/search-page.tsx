"use client"

import { Search } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

import { Input } from "@/components/ui/input"
import { useSearch } from "@/lib/search"
import { cleanSnippet, KIND_ICONS, kindLabel } from "./result-list"

export function SearchPage() {
  const router = useRouter()
  const params = useSearchParams()
  const [query, setQuery] = useState(params.get("q") ?? "")
  const { results, loading, error, settledQuery } = useSearch(query)
  const trimmed = query.trim()

  return (
    <div className="max-w-2xl space-y-6">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          router.replace(trimmed ? `/qidiruv?q=${encodeURIComponent(trimmed)}` : "/qidiruv")
        }}
        className="relative"
      >
        <Search
          className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          aria-hidden
        />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Maqola, fan yoki mavzu qidiring..."
          aria-label="Qidiruv"
          autoFocus
          className="h-12 pl-10 text-base"
        />
      </form>

      <div aria-live="polite" className="space-y-3">
        {trimmed.length < 2 && (
          <p className="text-muted-foreground">Qidirish uchun kamida 2 ta belgi kiriting.</p>
        )}
        {loading && <p className="text-muted-foreground">Qidirilmoqda...</p>}
        {error && (
          <p className="text-destructive">Qidiruvda xatolik yuz berdi. Qayta urinib koʻring.</p>
        )}
        {!loading &&
          !error &&
          trimmed.length >= 2 &&
          settledQuery === trimmed &&
          results.length === 0 && (
            <p className="text-muted-foreground">
              “{trimmed}” boʻyicha hech narsa topilmadi. Boshqa soʻz bilan urinib koʻring.
            </p>
          )}
      </div>

      {results.length > 0 && (
        <ul className="bg-card divide-y rounded-2xl border">
          {results.map((result) => {
            const Icon = KIND_ICONS[result.kind] ?? Search
            return (
              <li key={`${result.kind}-${result.id}`}>
                <Link
                  href={result.href}
                  className="hover:bg-accent/50 focus-visible:ring-ring flex items-start gap-3 p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
                >
                  <Icon className="text-muted-foreground mt-0.5 size-4 shrink-0" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{result.title}</span>
                    {result.snippet && (
                      <span className="text-muted-foreground line-clamp-2 block text-sm">
                        {cleanSnippet(result.snippet)}
                      </span>
                    )}
                  </span>
                  <span className="bg-muted text-muted-foreground shrink-0 rounded-full px-2 py-0.5 text-xs">
                    {kindLabel(result.kind)}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
