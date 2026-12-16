import { useState } from 'react'

import { getTagIcon } from './icons'
import type { Tag } from '#/components/expenses/types'

/** A tag's image, or its provided icon when there is no image or it fails. */
export function TagIcon({
  tag,
  className = 'size-4',
}: {
  tag: Pick<Tag, 'icon' | 'logo_url'>
  className?: string
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  if (tag.logo_url && tag.logo_url !== failedUrl) {
    return (
      <img
        src={tag.logo_url}
        alt=""
        onError={() => setFailedUrl(tag.logo_url)}
        className={`rounded-sm object-contain ${className}`}
      />
    )
  }
  const Icon = getTagIcon(tag.icon)
  return <Icon className={className} aria-hidden="true" />
}
