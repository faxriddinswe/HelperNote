"use client"

import { Command } from "cmdk"
import { CornerDownLeft, Search } from "lucide-react"
import { Dialog } from "radix-ui"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { extraNavItems, navItems } from "@/lib/site"
import { useSearch } from "@/lib/search"
import { cleanSnippet, KIND_ICONS, kindLabel } from "./result-list"

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const { results, loading, error, settledQuery } = useSearch(query)
  const trimmed = query.trim()

  function go(href: string) {
    onOpenChange(false)
    setQuery("")
    router.push(href)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) setQuery("")
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="bg-popover text-popover-foreground fixed top-[12vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border shadow-lg outline-none"
        >
          <Dialog.Title className="sr-only">Qidiruv</Dialog.Title>
          {/* shouldFilter=false: ranking comes from the database. */}
          <Command shouldFilter={false} label="Qidiruv" loop>
            <div className="flex items-center gap-3 border-b px-4">
              <Search className="text-muted-foreground size-4 shrink-0" aria-hidden />
              <Command.Input
                value={query}
                onValueChange={setQuery}
                placeholder="Maqola, fan yoki mavzu qidiring..."
                className="placeholder:text-muted-foreground h-12 w-full bg-transparent text-sm outline-none"
              />
              <kbd className="bg-muted text-muted-foreground rounded border px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>
            </div>
            <Command.List className="max-h-[60vh] overflow-y-auto p-2">
              {trimmed.length < 2 ? (
                <Command.Group
                  heading="Sahifalar"
                  className="text-muted-foreground text-xs [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  {[...navItems, ...extraNavItems].map((item) => (
                    <Command.Item
                      key={item.href}
                      value={item.href}
                      onSelect={() => go(item.href)}
                      className="text-foreground data-[selected=true]:bg-accent flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm"
                    >
                      <item.icon className="text-muted-foreground size-4" aria-hidden />
                      {item.label}
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : (
                <>
                  {loading && (
                    <p className="text-muted-foreground px-3 py-6 text-center text-sm">
                      Qidirilmoqda...
                    </p>
                  )}
                  {error && (
                    <p className="text-destructive px-3 py-6 text-center text-sm">
                      Qidiruvda xatolik. Qayta urinib koʻring.
                    </p>
                  )}
                  {!loading && !error && settledQuery === trimmed && results.length === 0 && (
                    <p className="text-muted-foreground px-3 py-6 text-center text-sm">
                      “{trimmed}” boʻyicha hech narsa topilmadi.
                    </p>
                  )}
                  {results.map((result) => {
                    const Icon = KIND_ICONS[result.kind] ?? Search
                    return (
                      <Command.Item
                        key={`${result.kind}-${result.id}`}
                        value={`${result.kind}-${result.id}`}
                        onSelect={() => go(result.href)}
                        className="data-[selected=true]:bg-accent flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 text-sm"
                      >
                        <Icon
                          className="text-muted-foreground mt-0.5 size-4 shrink-0"
                          aria-hidden
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{result.title}</span>
                          {result.snippet && (
                            <span className="text-muted-foreground line-clamp-1 block text-xs">
                              {cleanSnippet(result.snippet)}
                            </span>
                          )}
                        </span>
                        <span className="bg-muted text-muted-foreground shrink-0 rounded-full px-2 py-0.5 text-[11px]">
                          {kindLabel(result.kind)}
                        </span>
                      </Command.Item>
                    )
                  })}
                </>
              )}
            </Command.List>
            <div className="text-muted-foreground flex items-center justify-between border-t px-4 py-2 text-xs">
              <span>↑↓ tanlash</span>
              <span className="inline-flex items-center gap-1">
                <CornerDownLeft className="size-3" aria-hidden /> ochish
              </span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
