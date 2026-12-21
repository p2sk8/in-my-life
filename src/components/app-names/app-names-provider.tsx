import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

import { getAppNames } from './names'
import type { AppNames, NameLanguage } from './names'
import { readCookie, writeCookie } from '#/lib/cookies'

const COOKIE = 'name-language'

interface AppNamesContextValue {
  names: AppNames
  language: NameLanguage
  setLanguage: (language: NameLanguage) => void
}

const AppNamesContext = createContext<AppNamesContextValue>({
  names: getAppNames('en'),
  language: 'en',
  setLanguage: () => {},
})

export const useAppNames = () => useContext(AppNamesContext)

/** English unless the user chose Thai; remembered on this device. */
export function AppNamesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<NameLanguage>(() =>
    readCookie(COOKIE) === 'th' ? 'th' : 'en',
  )

  return (
    <AppNamesContext.Provider
      value={{
        names: getAppNames(language),
        language,
        setLanguage: (next) => {
          writeCookie(COOKIE, next)
          setLanguage(next)
        },
      }}
    >
      {children}
    </AppNamesContext.Provider>
  )
}
