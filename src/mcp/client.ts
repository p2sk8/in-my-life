import { createClient } from '@supabase/supabase-js'

/**
 * Acts as the user the token belongs to, under row security. Make one for each
 * request: a shared one would mix up users.
 */
export const createAgentClient = (token: string) =>
  createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_KEY,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${token}` } },
    },
  )
