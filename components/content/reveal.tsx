"use client"

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

/** Fade + slight rise when scrolled into view. Does nothing for users who prefer reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        className={className}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4, delay, ease: "easeOut" }}
      >
        {children}
      </m.div>
    </LazyMotion>
  )
}
