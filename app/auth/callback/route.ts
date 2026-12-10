import { NextResponse, type NextRequest } from "next/server"

import { getAdmin, syncEnvAdmin } from "@/lib/auth/admin"
import { createClient } from "@/lib/supabase/server"

/** OAuth redirect target: exchanges the code for a session, then routes by admin status. */
export async function GET(request: NextRequest) {
  const { origin, searchParams } = request.nextUrl
  const code = searchParams.get("code")

  if (!code) {
    return NextResponse.redirect(`${origin}/admin/login?error=missing_code`)
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.exchangeCodeForSession(code)
  if (error || !data.user) {
    return NextResponse.redirect(`${origin}/admin/login?error=auth_failed`)
  }

  // The destination is fixed on purpose: no user-controlled redirect target.
  if (data.user.email_confirmed_at) {
    await syncEnvAdmin(data.user.email)
  }
  const admin = await getAdmin()
  return NextResponse.redirect(`${origin}${admin ? "/admin" : "/admin/denied"}`)
}
