import type { ReactNode } from 'react'

const WIDTHS = {
  narrow: 'max-w-lg',
  normal: 'max-w-2xl',
  wide: 'max-w-lg lg:max-w-5xl',
}

/** The column every page sits in. */
export function Page({
  width = 'normal',
  children,
}: {
  width?: keyof typeof WIDTHS
  children: ReactNode
}) {
  return (
    <div
      className={`mx-auto w-full space-y-4 px-4 py-4 md:py-8 ${WIDTHS[width]}`}
    >
      {children}
    </div>
  )
}
