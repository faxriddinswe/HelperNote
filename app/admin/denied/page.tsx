import { ShieldAlert } from "lucide-react"
import Link from "next/link"

import { SubmitButton } from "@/components/admin/submit-button"
import { Button } from "@/components/ui/button"
import { signOut } from "../actions"

export const metadata = { title: "Ruxsat yoʻq" }

export default function AdminDeniedPage() {
  return (
    <main id="main" className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="max-w-md space-y-6 text-center">
        <div className="bg-destructive/10 text-destructive mx-auto flex size-12 items-center justify-center rounded-full">
          <ShieldAlert className="size-6" aria-hidden />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Ruxsat yoʻq</h1>
          <p className="text-muted-foreground">
            Bu Google akkaunt admin sifatida roʻyxatga olinmagan. Boshqa akkaunt bilan kirib
            koʻring.
          </p>
        </div>
        <div className="flex flex-col justify-center gap-2 sm:flex-row">
          <form action={signOut}>
            <SubmitButton>Boshqa akkaunt bilan kirish</SubmitButton>
          </form>
          <Button variant="ghost" asChild>
            <Link href="/">Saytga qaytish</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
