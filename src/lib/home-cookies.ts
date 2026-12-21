import { createIsomorphicFn } from '@tanstack/react-start'
import { getCookie } from '@tanstack/react-start/server'

/**
 * Copies of what the user's home page looks like, kept in cookies so that the
 * server can send it that way. Supabase stays the source of truth.
 */
type HomeCookie = 'app-colors' | 'home-layout'

const readRaw = createIsomorphicFn()
  .server((name: HomeCookie) => getCookie(name))
  .client((name: HomeCookie) =>
    document.cookie
      .split('; ')
      .find((part) => part.startsWith(`${name}=`))
      ?.slice(name.length + 1),
  )

/** The saved value, unchecked; undefined when missing or damaged. */
export function readHomeCookie(name: HomeCookie): unknown {
  try {
    return JSON.parse(decodeURIComponent(readRaw(name) ?? ''))
  } catch {
    return undefined
  }
}

export function writeHomeCookie(name: HomeCookie, value: unknown) {
  const text = encodeURIComponent(JSON.stringify(value))
  document.cookie = `${name}=${text}; path=/; max-age=31536000; samesite=lax`
}

/** For when nobody is signed in. */
export function clearHomeCookies() {
  for (const name of ['app-colors', 'home-layout'] satisfies HomeCookie[]) {
    document.cookie = `${name}=; path=/; max-age=0; samesite=lax`
  }
}
