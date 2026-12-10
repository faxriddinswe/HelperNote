"use client"

import { Loader2 } from "lucide-react"
import { useFormStatus } from "react-dom"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"

/** Submit button that shows a spinner while its parent <form> action is pending. */
export function SubmitButton({ children, disabled, ...props }: ComponentProps<typeof Button>) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending || disabled} {...props}>
      {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </Button>
  )
}
