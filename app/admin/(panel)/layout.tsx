import { Suspense, type ReactNode } from "react"

import { AdminShell } from "@/components/admin/admin-shell"
import { AdminSkeleton } from "@/components/admin/admin-skeleton"

export default function PanelLayout({ children }: { children: ReactNode }) {
  // Auth reads cookies (request-time data), so it must sit inside a Suspense boundary.
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  )
}
