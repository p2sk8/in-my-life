import { parseLocalDate } from '#/components/expenses/types'
import { SCOPE_LABELS } from './holidays'
import type { Holiday } from './holidays'
import { SCOPE_STYLES } from './scope-styles'

export function HolidayList({ holidays }: { holidays: Holiday[] }) {
  if (holidays.length === 0) {
    return (
      <p className="text-sm text-base-content/60">No holidays this month.</p>
    )
  }

  return (
    <ul className="space-y-2">
      {holidays.map((holiday) => {
        const date = parseLocalDate(holiday.date)
        const label = SCOPE_LABELS[holiday.scope]
        return (
          <li
            key={`${holiday.date}-${holiday.name}`}
            className="flex items-start gap-3"
          >
            <div
              className={`flex w-12 shrink-0 flex-col items-center rounded-lg py-1 ${SCOPE_STYLES[holiday.scope]}`}
            >
              <span className="text-base font-bold tabular-nums">
                {date.getDate()}
              </span>
              <span className="text-xs text-base-content/60">
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold md:text-base">
                {holiday.name}
              </p>
              <p lang="th" className="text-xs text-base-content/60 md:text-sm">
                {holiday.thaiName}
              </p>
              {label && (
                <span className="badge badge-sm badge-ghost mt-1 h-auto">
                  {label}
                </span>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
