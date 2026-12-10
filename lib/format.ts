import { SITE_TIME_ZONE } from "@/lib/datetime"

const MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentyabr",
  "oktyabr",
  "noyabr",
  "dekabr",
]

function tashkentParts(iso: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE_TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso))
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
  }
}

/** "10 dekabr 2026" (Tashkent time). */
export function formatDate(iso: string): string {
  const { year, month, day } = tashkentParts(iso)
  return `${day} ${MONTHS[month - 1]} ${year}`
}

/** "10 dekabr, 14:30" (Tashkent time). */
export function formatDateTime(iso: string): string {
  const { month, day, hour, minute } = tashkentParts(iso)
  return `${day} ${MONTHS[month - 1]}, ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
}

/** "2026-12" style key plus a label like "Dekabr 2026", used to group deadlines by month. */
export function monthGroup(iso: string): { key: string; label: string } {
  const { year, month } = tashkentParts(iso)
  const name = MONTHS[month - 1]
  return {
    key: `${year}-${String(month).padStart(2, "0")}`,
    label: `${name[0].toUpperCase()}${name.slice(1)} ${year}`,
  }
}

/** Human countdown such as "3 kun qoldi" or "5 soat qoldi". `now` is passed in to keep this pure. */
export function formatCountdown(
  targetIso: string,
  now: number,
): { text: string; urgent: boolean; past: boolean } {
  const diff = new Date(targetIso).getTime() - now
  if (diff <= 0) return { text: "Muddat tugagan", urgent: false, past: true }

  const minutes = Math.floor(diff / 60_000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days >= 1) return { text: `${days} kun qoldi`, urgent: days <= 3, past: false }
  if (hours >= 1) return { text: `${hours} soat qoldi`, urgent: true, past: false }
  return { text: `${Math.max(minutes, 1)} daqiqa qoldi`, urgent: true, past: false }
}

/** Approximate reading time in minutes for Uzbek text (~180 words per minute). */
export function readingMinutes(html: string): number {
  const words = html
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.ceil(words / 180))
}
