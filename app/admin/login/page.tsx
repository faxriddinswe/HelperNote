import { ShieldCheck } from "lucide-react"
import Link from "next/link"
import { Suspense } from "react"

import { SubmitButton } from "@/components/admin/submit-button"
import { Logo } from "@/components/layout/logo"
import { signInWithGoogle } from "../actions"

const errors: Record<string, string> = {
  missing_code: "Kirish kodi topilmadi. Qaytadan urinib koʻring.",
  auth_failed: "Kirishda xatolik yuz berdi. Qaytadan urinib koʻring.",
  oauth_start: "Google bilan ulanib boʻlmadi. Birozdan soʻng urinib koʻring.",
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z"
      />
      <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.8V6.5H1.4a12 12 0 0 0 0 11l4-3.1Z" />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z"
      />
    </svg>
  )
}

async function LoginError({
  searchParams,
}: {
  searchParams: PageProps<"/admin/login">["searchParams"]
}) {
  const { error } = await searchParams
  const message = typeof error === "string" ? errors[error] : undefined
  if (!message) return null

  return (
    <p role="alert" className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm">
      {message}
    </p>
  )
}

export default function AdminLoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main id="main" className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Logo />
          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold">Admin panelga kirish</h1>
            <p className="text-muted-foreground text-sm">
              Faqat ruxsat berilgan Google akkauntlar kira oladi.
            </p>
          </div>
        </div>

        <div className="bg-card shadow-soft space-y-4 rounded-2xl border p-6">
          <Suspense>
            <LoginError searchParams={searchParams} />
          </Suspense>
          <form action={signInWithGoogle}>
            <SubmitButton variant="outline" size="lg" className="w-full">
              <GoogleIcon />
              Google bilan kirish
            </SubmitButton>
          </form>
          <p className="text-muted-foreground flex items-center justify-center gap-1.5 text-xs">
            <ShieldCheck className="size-3.5" aria-hidden />
            Talabalar uchun kirish shart emas
          </p>
        </div>

        <p className="text-center text-sm">
          <Link href="/" className="text-muted-foreground underline-offset-4 hover:underline">
            Saytga qaytish
          </Link>
        </p>
      </div>
    </main>
  )
}
