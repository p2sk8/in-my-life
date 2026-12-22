import type { CSSProperties, ReactNode } from 'react'

import { parseLocalDate } from '#/components/expenses/types'

/** A line of a list with the day it falls on in a colored tile. */
export function DateRow({
  date,
  tile,
  tileStyle,
  children,
}: {
  /** `YYYY-MM-DD` */
  date: string
  tile: string
  tileStyle?: CSSProperties
  children: ReactNode
}) {
  const day = parseLocalDate(date)
  return (
    <div className="flex w-full items-start gap-3 text-left">
      <div
        className={`flex w-12 shrink-0 flex-col items-center rounded-xl py-1 ${tile}`}
        style={tileStyle}
      >
        <span className="text-base font-bold tabular-nums">
          {day.getDate()}
        </span>
        <span className="text-xs text-base-content/70">
          {day.toLocaleDateString('en-US', { weekday: 'short' })}
        </span>
      </div>
      <div className="min-w-0 flex-1 break-words">{children}</div>
    </div>
  )
}
