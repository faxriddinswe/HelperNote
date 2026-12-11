import Link from "next/link"

export function Logo() {
  return (
    <Link
      href="/"
      className="focus-visible:ring-ring flex items-center gap-2.5 rounded-lg font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none"
    >
      <span
        aria-hidden
        className="bg-brand flex size-8 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm"
      >
        H
      </span>
      <span>HelperNote</span>
    </Link>
  )
}
