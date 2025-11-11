import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  // Provide an early, clear error during development if env vars are missing
  // This throws only at runtime when the module is imported.
  throw new Error(
    "Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
  )
}

declare global {
  // eslint-disable-next-line no-var
  var __supabase__: SupabaseClient | undefined
}

// Create a singleton client to avoid multiple instances in dev HMR
export const supabase: SupabaseClient =
  globalThis.__supabase__ || createClient(supabaseUrl, supabaseAnonKey)

if (!globalThis.__supabase__) {
  globalThis.__supabase__ = supabase
}


