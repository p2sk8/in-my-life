import type { ComponentProps } from 'react'

/** For the few places that cannot use `Card` itself. */
export const CARD = 'rounded-2xl border border-base-200 bg-base-100 shadow-xs'

/** The surface everything on a page sits on. */
export function Card({
  as: Tag = 'div',
  className = '',
  ...props
}: ComponentProps<'div'> & { as?: 'div' | 'section' }) {
  return <Tag className={`${CARD} p-4 md:p-5 ${className}`} {...props} />
}

/** A card of rows with lines between them. Each row brings its own padding. */
export const LIST_CARD = `${CARD} divide-y divide-base-300`
