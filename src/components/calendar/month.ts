import { dateToString, parseLocalDate } from '#/components/expenses/types'
import { HOLIDAYS } from './holidays'
import type { Holiday } from './holidays'

export const COVERED_YEARS = [
  ...new Set(HOLIDAYS.map((h) => parseLocalDate(h.date).getFullYear())),
]

/** Weeks of a month, Sunday first. Days outside the month are `null`. */
export function getMonthWeeks(month: Date): (string | null)[][] {
  const year = month.getFullYear()
  const index = month.getMonth()
  const leading = new Date(year, index, 1).getDay()
  const length = new Date(year, index + 1, 0).getDate()

  const cells = Array.from(
    { length: Math.ceil((leading + length) / 7) * 7 },
    (_, i) => {
      const day = i - leading + 1
      if (day < 1 || day > length) return null
      return dateToString(new Date(year, index, day))
    },
  )

  return Array.from({ length: cells.length / 7 }, (_, i) =>
    cells.slice(i * 7, i * 7 + 7),
  )
}

export function getMonthHolidays(month: Date): Holiday[] {
  const prefix = dateToString(month).slice(0, 7)
  return HOLIDAYS.filter((h) => h.date.startsWith(prefix))
}
