import { createClient as createSupabaseClient } from "@supabase/supabase-js"

import { publicEnv } from "@/lib/env"
import type { Database } from "@/types/database"

/** Anonymous Supabase client for the browser (used by search). RLS limits it to published content. */
export function createClient() {
  return createSupabaseClient<Database>(publicEnv.supabaseUrl, publicEnv.supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
