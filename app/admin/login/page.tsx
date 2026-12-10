import { ShieldCheck } from "lucide-react"
import Link from "next/link"

import { LoginForm } from "@/components/admin/login-form"
import { Logo } from "@/components/layout/logo"

export const metadata = { title: "Kirish" }

export default function AdminLoginPage() {
  return (
    <main id="main" className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Logo />
          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold">Admin panelga kirish</h1>
            <p className="text-muted-foreground text-sm">Faqat ruxsat berilgan admin kira oladi.</p>
          </div>
        </div>

        <div className="bg-card shadow-soft space-y-4 rounded-2xl border p-6">
          <LoginForm />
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
