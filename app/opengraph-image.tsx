import { ImageResponse } from "next/og"

export const alt = "HelperNote: Foundation talabalari uchun qo‘llanma"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #16a34a 140%)",
        color: "white",
      }}
    >
      <div style={{ fontSize: 40, opacity: 0.85, display: "flex" }}>HelperNote</div>
      <div
        style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.1, marginTop: 24, display: "flex" }}
      >
        Foundation talabalari uchun aniq yo‘l xaritasi
      </div>
      <div style={{ fontSize: 34, opacity: 0.85, marginTop: 32, display: "flex" }}>
        Imtihonlar · Assignment · Grant · Roadmap
      </div>
    </div>,
    size,
  )
}
