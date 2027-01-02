import { useState } from 'react'

import { POCKET_ICONS } from './types'
import type { Pocket } from './types'

/** The icon or picture being chosen in a pocket form. */
export function usePocketIcon(pocket?: Pocket) {
  const [kind, setKind] = useState<'icon' | 'image'>(
    pocket?.logo_url ? 'image' : 'icon',
  )
  const [icon, setIcon] = useState(pocket?.icon ?? POCKET_ICONS[0])
  const [link, setLink] = useState(pocket?.logo_url ?? '')

  const url = link.trim()
  const isBadLink = url !== '' && !/^https?:\/\/./i.test(url)

  return {
    kind,
    setKind,
    icon,
    setIcon,
    link,
    setLink,
    isBadLink,
    /** The icon stays, for when the picture cannot be loaded. */
    values: { icon, logo_url: kind === 'image' ? url : null },
    isValid: kind === 'icon' || (url !== '' && !isBadLink),
    reset() {
      setKind('icon')
      setIcon(POCKET_ICONS[0])
      setLink('')
    },
  }
}
