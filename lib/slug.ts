/**
 * Turns an Uzbek (Latin) title into a URL slug.
 * "Oʻzbekiston tarixi" -> "ozbekiston-tarixi", "Gʻoya & Imtihon" -> "goya-imtihon".
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[ʻʼ’‘`´']/g, "") // oʻ / gʻ / tutuq belgisi: drop the apostrophe-like mark
    .replace(/[ʻ]/g, "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip diacritics (ş -> s, ğ -> g, ...)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
