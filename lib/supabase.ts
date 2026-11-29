import { createClient as createSupabaseClient } from '@supabase/supabase-js'

type WaitlistDatabase = {
  public: {
    Tables: {
      waitlist: {
        Row: { id: number; email: string; instagram: string | null; skin_type: string; created_at: string }
        Insert: { id?: never; email: string; instagram?: string | null; skin_type: string; created_at?: string }
        Update: { id?: never; email?: string; instagram?: string | null; skin_type?: string; created_at?: string }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      waitlist_count: { Args: Record<string, never>; Returns: number }
      join_waitlist: { Args: { p_email: string; p_instagram: string | null; p_skin_type: string }; Returns: { spot_number: number; already_joined: boolean }[] }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

let browserClient: ReturnType<typeof createSupabaseClient<WaitlistDatabase>> | undefined

export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) return null
  browserClient ??= createSupabaseClient<WaitlistDatabase>(url, key)
  return browserClient
}
