import type { FieldValues, Path, UseFormSetError } from "react-hook-form"
import { toast } from "sonner"

import type { ActionResult } from "@/lib/actions/result"

/** Shows server-side errors on the matching form fields; returns true on success. */
export function applyResult<T extends FieldValues, R>(
  result: ActionResult<R>,
  setError: UseFormSetError<T>,
): result is { ok: true; data: R } {
  if (result.ok) return true

  for (const [name, message] of Object.entries(result.fieldErrors ?? {})) {
    setError(name as Path<T>, { type: "server", message })
  }
  toast.error(result.error)
  return false
}
