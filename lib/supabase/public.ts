import { createClient as createSupabaseClient } from "@supabase/supabase-js"

import { publicEnv } from "@/lib/env"
import type { Database } from "@/types/database"

/**
 * Cookie-less anonymous client for public pages. It never touches cookies(), so
 * pages that use it stay static / ISR. RLS limits it to published content.
 */
export function createPublicClient() {
  return createSupabaseClient<Database>(publicEnv.supabaseUrl, publicEnv.supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
