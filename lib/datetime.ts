/** The site is for students in Uzbekistan: all admin-entered times are Tashkent time (UTC+5, no DST). */
export const SITE_TIME_ZONE = "Asia/Tashkent"
const OFFSET_MS = 5 * 60 * 60 * 1000

/** `YYYY-MM-DDTHH:mm` from <input type="datetime-local"> (Tashkent wall time) -> UTC ISO string. */
export function tashkentLocalToIso(local: string): string {
  const withSeconds = local.length === 16 ? `${local}:00` : local
  return new Date(`${withSeconds}+05:00`).toISOString()
}

/** UTC ISO string -> `YYYY-MM-DDTHH:mm` in Tashkent wall time, for datetime-local inputs. */
export function isoToTashkentLocal(iso: string): string {
  return new Date(new Date(iso).getTime() + OFFSET_MS).toISOString().slice(0, 16)
}
