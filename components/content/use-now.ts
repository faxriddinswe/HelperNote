"use client"

import { useEffect, useState } from "react"

/**
 * Current time, or `null` until mounted. Returning null on the server and first
 * client render keeps SSR output identical to hydration (no mismatch).
 */
export function useNow(intervalMs = 60_000): number | null {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const id = window.setInterval(tick, intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])

  return now
}
