import { useMatches } from '@tanstack/react-router'

import { appOfPath } from '#/components/app-colors/apps'

/** The app of the page being shown, not of one still loading. */
export const useCurrentApp = () =>
  useMatches({
    select: (matches) => appOfPath(matches.at(-1)?.pathname ?? '/'),
  })
