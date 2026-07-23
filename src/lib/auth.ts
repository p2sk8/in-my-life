import { createServerFn } from '@tanstack/react-start'
import { redirect } from '@tanstack/react-router'
import { createServerSupabase } from '../utils/supabase-server'

export const getUser = createServerFn({ method: 'GET' }).handler(async () => {
  const supabase = createServerSupabase()
  const { data } = await supabase.auth.getUser()
  return data.user
})

export async function requireAuth() {
  const user = await getUser()
  if (!user) throw redirect({ to: '/auth/login' })
  return user
}

export async function redirectIfAuthenticated() {
  const user = await getUser()
  if (user) throw redirect({ to: '/' })
}
