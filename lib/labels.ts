export const SITE_TIME_ZONE = "Asia/Tashkent"

export const resourceTypeLabels = {
  book: "Kitob",
  video: "Video",
  course: "Kurs",
  website: "Veb-sayt",
  article: "Maqola",
  other: "Materiallar",
} as const
export type ResourceKind = keyof typeof resourceTypeLabels

export const deadlineTypes = ["midterm", "final", "assignment", "other"] as const
export const deadlineTypeLabels: Record<(typeof deadlineTypes)[number], string> = {
  midterm: "Oraliq nazorat",
  final: "Yakuniy imtihon",
  assignment: "Assignment",
  other: "Boshqa",
}
