import type { ComponentProps } from 'react'

/** The title of a card or a part of a page. */
export function SectionTitle({
  className = '',
  ...props
}: ComponentProps<'h2'>) {
  return <h2 className={`font-display text-xl ${className}`} {...props} />
}
