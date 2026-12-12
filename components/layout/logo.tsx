import Image from "next/image"
import Link from "next/link"

export function Logo() {
  return (
    <Link
      href="/"
      className="focus-visible:ring-ring flex items-center gap-2.5 rounded-lg font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none"
    >
      <Image
        src="/pdp-logo.jpg"
        alt=""
        width={64}
        height={64}
        priority
        className="size-8 rounded-full shadow-sm"
      />
      <span>HelperNote</span>
    </Link>
  )
}
