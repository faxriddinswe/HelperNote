import { createClient } from "@/lib/supabase/client"

const MAX_BYTES = 5 * 1024 * 1024
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
}

/** Uploads an image to the public `images` bucket and returns its public URL. */
export async function uploadImage(file: File): Promise<string> {
  if (!ALLOWED.includes(file.type)) {
    throw new Error("Faqat JPG, PNG, WebP, GIF yoki AVIF rasm yuklash mumkin.")
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Rasm hajmi 5 MB dan oshmasligi kerak.")
  }

  const supabase = createClient()
  const now = new Date()
  const path = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${crypto.randomUUID()}.${EXTENSIONS[file.type]}`

  const { error } = await supabase.storage
    .from("images")
    .upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false })
  if (error) throw new Error("Rasmni yuklab boʻlmadi. Admin sifatida kirganingizni tekshiring.")

  return supabase.storage.from("images").getPublicUrl(path).data.publicUrl
}
