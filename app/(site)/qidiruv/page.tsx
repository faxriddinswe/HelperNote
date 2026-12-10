import type { Metadata } from "next"
import { Suspense } from "react"

import { PageIntro } from "@/components/content/page-intro"
import { SearchPage } from "@/components/search/search-page"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Qidiruv",
  description: "Maqolalar, fanlar va roadmap mavzulari boʻyicha qidiruv.",
  robots: { index: false },
}

export default function SearchRoute() {
  return (
    <>
      <PageIntro title="Qidiruv" />
      <Suspense fallback={<Skeleton className="h-12 max-w-2xl rounded-lg" />}>
        <SearchPage />
      </Suspense>
    </>
  )
}
