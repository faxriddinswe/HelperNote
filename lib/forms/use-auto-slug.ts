"use client"

import { useEffect } from "react"
import {
  useWatch,
  type FieldValues,
  type Path,
  type PathValue,
  type UseFormReturn,
} from "react-hook-form"

import { slugify } from "@/lib/slug"

/**
 * Keeps `slugField` in sync with `sourceField` until the user edits the slug by hand.
 * Never touches the slug of an existing record (`isEdit`), so public URLs stay stable.
 */
export function useAutoSlug<T extends FieldValues, TOut extends FieldValues | undefined = T>(
  form: UseFormReturn<T, unknown, TOut>,
  sourceField: Path<T>,
  slugField: Path<T>,
  isEdit: boolean,
) {
  const source = useWatch({ control: form.control, name: sourceField })
  const dirtyFields: Record<string, unknown> = form.formState.dirtyFields
  const slugTouched = Boolean(dirtyFields[slugField])

  useEffect(() => {
    if (isEdit || slugTouched) return
    form.setValue(slugField, slugify(String(source ?? "")) as PathValue<T, Path<T>>, {
      shouldValidate: false,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, isEdit, slugTouched])
}
