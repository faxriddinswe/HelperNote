"use client"

import { Loader2, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import type { ActionResult } from "@/lib/actions/result"

interface DeleteButtonProps {
  /** Server Action that deletes the row. */
  action: (id: string) => Promise<ActionResult>
  id: string
  /** Shown in the confirmation text, e.g. the article title. */
  itemName: string
  /** Where to go afterwards. Omit to just refresh the current page. */
  redirectTo?: string
  iconOnly?: boolean
}

/** Delete button with a mandatory confirmation dialog. */
export function DeleteButton({ action, id, itemName, redirectTo, iconOnly }: DeleteButtonProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  function confirmDelete() {
    startTransition(async () => {
      const result = await action(id)
      if (!result.ok) {
        toast.error(result.error)
        return
      }
      toast.success("Oʻchirildi")
      setOpen(false)
      if (redirectTo) router.push(redirectTo)
      router.refresh()
    })
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant={iconOnly ? "ghost" : "outline"}
          size={iconOnly ? "icon" : "sm"}
          className="text-destructive hover:text-destructive"
          aria-label={`${itemName} — oʻchirish`}
        >
          <Trash2 className="size-4" aria-hidden />
          {!iconOnly && "Oʻchirish"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Oʻchirishni tasdiqlaysizmi?</AlertDialogTitle>
          <AlertDialogDescription>
            «{itemName}» butunlay oʻchiriladi. Bu amalni qaytarib boʻlmaydi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Bekor qilish</AlertDialogCancel>
          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault()
              confirmDelete()
            }}
            disabled={pending}
            variant="destructive"
          >
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
            Oʻchirish
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
