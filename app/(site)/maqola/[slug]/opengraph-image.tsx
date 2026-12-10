import { ImageResponse } from "next/og"

import { getArticle } from "@/lib/data/public"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function ArticleOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const data = await getArticle(slug)
  const title = data?.article.title ?? "HelperNote"
  const section = data?.section.title ?? ""

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#0b1220",
        color: "white",
      }}
    >
      <div style={{ fontSize: 36, color: "#60a5fa", display: "flex" }}>
        HelperNote{section ? ` · ${section}` : ""}
      </div>
      <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.15, display: "flex" }}>
        {title.slice(0, 110)}
      </div>
      <div style={{ fontSize: 30, opacity: 0.7, display: "flex" }}>
        Foundation talabalari uchun qo‘llanma
      </div>
    </div>,
    size,
  )
}
