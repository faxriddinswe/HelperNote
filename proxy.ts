import { NextResponse, type NextRequest } from "next/server"

import { updateSession } from "@/lib/supabase/proxy"

const PUBLIC_ADMIN_PATHS = new Set(["/admin/login", "/admin/denied"])

/**
 * Guards /admin/*: anonymous visitors are sent to the login page.
 * Whether the signed-in user is an admin is verified in the admin layout and in
 * every Server Action (see lib/auth/admin.ts) and again by RLS in the database.
 */
export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request)

  if (!user && !PUBLIC_ADMIN_PATHS.has(request.nextUrl.pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = "/admin/login"
    url.search = ""
    return NextResponse.redirect(url)
  }

  return response
}

export const config = {
  matcher: ["/admin/:path*"],
}
