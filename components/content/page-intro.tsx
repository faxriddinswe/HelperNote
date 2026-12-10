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
    <header className="mb-10 max-w-2xl space-y-3">
      <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
      {description && <p className="text-muted-foreground text-lg">{description}</p>}
      {children}
    </header>
  )
}
