import { createServerFn } from '@tanstack/react-start'
import { redirect } from '@tanstack/react-router'
import { createServerSupabase } from '../utils/supabase-server'

const getUser = createServerFn({ method: 'GET' }).handler(async () => {
  const supabase = createServerSupabase()
  const { data } = await supabase.auth.getUser()
  return data.user
})

/**
 * In the browser, read the saved session instead of asking the server, so that
 * moving between pages is instant. It is only checked for expiry; row security
 * is what protects the data.
 */
async function getCurrentUser() {
  if (typeof window === 'undefined') return getUser()
  const { supabase } = await import('../utils/supabase')
  const { data } = await supabase.auth.getSession()
  return data.session?.user ?? null
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) throw redirect({ to: '/auth/login' })
  return user
}

export async function redirectIfAuthenticated() {
  const user = await getUser()
  if (user) throw redirect({ to: '/' })
}
