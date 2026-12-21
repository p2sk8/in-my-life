import { clearCookie, readCookie, writeCookie } from './cookies'

/**
 * Copies of what the user's home page looks like, kept in cookies so that the
 * server can send it that way. Supabase stays the source of truth.
 */
const HOME_COOKIES = ['app-colors', 'home-layout'] as const
type HomeCookie = (typeof HOME_COOKIES)[number]

export const readHomeCookie = (name: HomeCookie) => readCookie(name)

export const writeHomeCookie = (name: HomeCookie, value: unknown) =>
  writeCookie(name, value)

/** For when nobody is signed in. */
export const clearHomeCookies = () => HOME_COOKIES.forEach(clearCookie)
