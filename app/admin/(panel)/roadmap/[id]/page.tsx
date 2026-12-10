import { notFound } from "next/navigation"
import { connection } from "next/server"

import { PageHeader } from "@/components/admin/page-header"
import { TrackForm } from "@/components/admin/forms/track-form"
import type { EditableNode } from "@/components/admin/roadmap/node-editor"
import { TreeEditor } from "@/components/admin/roadmap/tree-editor"
import { createClient } from "@/lib/supabase/server"

export const metadata = { title: "Yoʻnalishni tahrirlash" }

export default async function EditTrackPage({ params }: PageProps<"/admin/roadmap/[id]">) {
  await connection()
  const { id } = await params
  const supabase = await createClient()

  const [{ data: track }, { data: parents }, { data: nodes }] = await Promise.all([
    supabase.from("tracks").select("*").eq("id", id).maybeSingle(),
    supabase.from("tracks").select("id, title").is("parent_id", null).order("sort_order"),
    supabase
      .from("roadmap_nodes")
      .select("*, node_resources(*)")
      .eq("track_id", id)
      .order("sort_order"),
  ])
  if (!track) notFound()

  const editable: EditableNode[] = (nodes ?? []).map(({ node_resources, ...node }) => ({
    id: node.id,
    parent_id: node.parent_id,
    title: node.title,
    description: node.description,
    node_type: node.node_type as EditableNode["node_type"],
    sort_order: node.sort_order,
    resources: [...node_resources]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((r) => ({
        id: r.id,
        title: r.title,
        url: r.url,
        type: r.type as EditableNode["resources"][number]["type"],
      })),
  }))

  return (
    <div className="space-y-10">
      <PageHeader title="Yoʻnalishni tahrirlash" description={track.title} />
      <TrackForm
        parents={parents ?? []}
        initial={{
          id: track.id,
          title: track.title,
          slug: track.slug,
          description: track.description,
          icon: track.icon,
          parent_id: track.parent_id,
          sort_order: track.sort_order,
          is_published: track.is_published,
        }}
      />
      <TreeEditor trackId={track.id} nodes={editable} />
    </div>
  )
}
