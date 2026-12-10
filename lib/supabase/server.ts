import "server-only"

import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { connection } from "next/server"

import { publicEnv } from "@/lib/env"
import type { Database } from "@/types/database"

/** Supabase client for Server Components, Server Actions and Route Handlers (RLS applies). */
export async function createClient() {
  // supabase-js reads the clock (token expiry). With per-link prefetching enabled, Next requires
  // request-time data access to precede any time read, so we opt in explicitly.
  await connection()
  const cookieStore = await cookies()

  return createServerClient<Database>(publicEnv.supabaseUrl, publicEnv.supabaseAnonKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options)
          }
        } catch {
          // Called from a Server Component: cookies are read-only there.
          // Safe to ignore because the proxy refreshes the session.
        }
      },
    },
  })
}
