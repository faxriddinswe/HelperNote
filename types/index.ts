import type { Database } from "./database"

type Tables = Database["public"]["Tables"]

export type Row<T extends keyof Tables> = Tables[T]["Row"]
export type Insert<T extends keyof Tables> = Tables[T]["Insert"]
export type Update<T extends keyof Tables> = Tables[T]["Update"]

export type Section = Row<"sections">
export type Article = Row<"articles">
export type Subject = Row<"subjects">
export type SubjectResource = Row<"subject_resources">
export type Track = Row<"tracks">
export type RoadmapNode = Row<"roadmap_nodes">
export type NodeResource = Row<"node_resources">
export type Deadline = Row<"deadlines">

export type NodeType = "topic" | "subtopic" | "recommended" | "optional"
export type ResourceType = "book" | "video" | "course" | "website" | "article" | "other"
export type DeadlineType = "midterm" | "final" | "assignment" | "other"

export type SearchResult = Database["public"]["Functions"]["search_content"]["Returns"][number]
