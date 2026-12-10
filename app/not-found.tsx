import Link from "next/link"

import { SiteShell } from "@/components/layout/site-shell"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex flex-col items-center py-24 text-center">
        <p className="text-primary-text text-sm font-medium">404</p>
        <h1 className="mt-2 text-3xl font-semibold">Sahifa topilmadi</h1>
        <p className="text-muted-foreground mt-3 max-w-md">
          Siz izlagan sahifa mavjud emas yoki koʻchirilgan.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Bosh sahifaga qaytish</Link>
        </Button>
      </div>
    </SiteShell>
  )
}
