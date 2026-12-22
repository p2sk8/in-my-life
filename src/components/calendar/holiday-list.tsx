import { DateRow } from '#/components/shared/date-row'
import { SCOPE_LABELS } from './holidays'
import type { Holiday } from './holidays'
import { SCOPE_STYLES } from './scope-styles'

export function HolidayList({ holidays }: { holidays: Holiday[] }) {
  if (holidays.length === 0) {
    return (
      <p className="text-sm text-base-content/70">No holidays this month.</p>
    )
  }

  return (
    <ul className="divide-y divide-base-300">
      {holidays.map((holiday) => {
        const label = SCOPE_LABELS[holiday.scope]
        return (
          <li key={`${holiday.date}-${holiday.name}`} className="py-3">
            <DateRow date={holiday.date} tile={SCOPE_STYLES[holiday.scope]}>
              <p className="text-sm font-semibold md:text-base">
                {holiday.name}
              </p>
              <p lang="th" className="text-xs text-base-content/70 md:text-sm">
                {holiday.thaiName}
              </p>
              {label && (
                <span className="badge badge-sm badge-ghost mt-1 h-auto">
                  {label}
                </span>
              )}
            </DateRow>
          </li>
        )
      })}
    </ul>
  )
}
