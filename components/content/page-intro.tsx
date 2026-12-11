import type { ReactNode } from "react"

export function PageIntro({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <header className="mb-12 max-w-3xl space-y-4">
      <h1 className="text-[2.1rem] leading-[1.05] font-semibold tracking-tight sm:text-7xl sm:leading-[1.02]">
        {title}
      </h1>
      {description && <p className="text-muted-foreground text-lg sm:text-xl">{description}</p>}
      {children}
    </header>
  )
}
