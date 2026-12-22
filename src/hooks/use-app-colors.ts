import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

import { cleanAppColors } from '#/components/app-colors/palette'
import type { AppColors } from '#/components/app-colors/palette'
import { useAuth } from '#/components/auth-provider'
import { readHomeCookie, writeHomeCookie } from '#/lib/home-cookies'
import { appColorsQueryOptions } from '#/queries/app-colors'

/** The colors the user chose for the apps; the defaults when signed out. */
export function useAppColors(): AppColors {
  const { isAuthenticated, isPending } = useAuth()
  const { data } = useQuery({
    ...appColorsQueryOptions,
    enabled: isAuthenticated,
  })
  // What the last visit showed, until the sign-in check and the query finish.
  const [saved] = useState(() => cleanAppColors(readHomeCookie('app-colors')))

  useEffect(() => {
    if (data) writeHomeCookie('app-colors', data.colors)
  }, [data])

  return isPending || isAuthenticated ? (data?.colors ?? saved) : {}
}
