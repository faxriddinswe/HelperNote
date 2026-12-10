export const NODE_TYPE_LABELS = {
  topic: "Asosiy mavzu",
  subtopic: "Quyi mavzu",
  recommended: "Tavsiya etiladi",
  optional: "Ixtiyoriy",
} as const

export type NodeKind = keyof typeof NODE_TYPE_LABELS
