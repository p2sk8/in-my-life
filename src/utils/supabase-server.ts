import { createServerClient } from '@supabase/ssr'
import { getRequest, setCookie } from '@tanstack/react-start/server'

function parseCookies(cookieHeader: string) {
  const cookies: { name: string; value: string }[] = []
  if (!cookieHeader) return cookies
  for (const part of cookieHeader.split(';')) {
    const i = part.indexOf('=')
    if (i === -1) continue
    const name = part.slice(0, i).trim()
    if (!name) continue
    const value = part.slice(i + 1).trim()
    cookies.push({ name, value })
  }
  return cookies
}

export function createServerSupabase() {
  const request = getRequest()

  return createServerClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_KEY,
    {
      cookies: {
        getAll() {
          return parseCookies(request.headers.get('Cookie') ?? '')
        },
        setAll(cookiesToSet) {
          for (const { name, value, options } of cookiesToSet) {
            setCookie(name, value, options)
          }
        },
      },
    },
  )
}
