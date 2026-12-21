import { createIsomorphicFn } from '@tanstack/react-start'
import { getCookie } from '@tanstack/react-start/server'

const readRaw = createIsomorphicFn()
  .server((name: string) => getCookie(name))
  .client((name: string) =>
    document.cookie
      .split('; ')
      .find((part) => part.startsWith(`${name}=`))
      ?.slice(name.length + 1),
  )

/**
 * Reads a JSON cookie, on the server too, so that the first page already shows
 * it. Unchecked; undefined when missing or damaged.
 */
export function readCookie(name: string): unknown {
  try {
    return JSON.parse(decodeURIComponent(readRaw(name) ?? ''))
  } catch {
    return undefined
  }
}

export function writeCookie(name: string, value: unknown) {
  const text = encodeURIComponent(JSON.stringify(value))
  document.cookie = `${name}=${text}; path=/; max-age=31536000; samesite=lax`
}

export function clearCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; samesite=lax`
}
