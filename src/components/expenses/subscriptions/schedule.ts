import { dateToString, parseLocalDate } from '../types'

export type Frequency = 'monthly' | 'yearly'

/** When a subscription is paid. All dates are `YYYY-MM-DD`. */
export interface Schedule {
  frequency: Frequency
  first_date: string
  /** The chosen day of the month; a shorter month uses its last day. */
  pay_day: number
  end_date: string | null
}

/** The same limits as in the database. */
export const MIN_DATE = '2000-01-01'
export const MAX_DATE = '2100-12-31'

const daysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate()

/**
 * The first payment date on or after a day, leaving out the end date. It counts
 * from the first date and the chosen day, never from the last payment, so that
 * 31 January and 28 February are followed by 31 March.
 *
 * The database decides which expenses are added, with the same rule in
 * `sql/subscriptions.sql`. This one is for what the form shows before saving.
 */
export function paymentOnOrAfter(
  { frequency, first_date, pay_day }: Schedule,
  from: string,
): string {
  const target = from > first_date ? from : first_date
  const first = parseLocalDate(first_date)
  const to = parseLocalDate(target)
  const step = frequency === 'yearly' ? 12 : 1
  const between =
    (to.getFullYear() - first.getFullYear()) * 12 +
    to.getMonth() -
    first.getMonth()

  for (let months = Math.floor(between / step) * step; ; months += step) {
    const month = new Date(first.getFullYear(), first.getMonth() + months, 1)
    const day = Math.min(
      pay_day,
      daysInMonth(month.getFullYear(), month.getMonth()),
    )
    const date = dateToString(
      new Date(month.getFullYear(), month.getMonth(), day),
    )
    if (date >= target) return date
  }
}

/** How many payment dates came before `today`. */
export function countPastPayments(schedule: Schedule, today: string): number {
  const { end_date } = schedule
  let count = 0
  let date = schedule.first_date
  while (date < today && (!end_date || date <= end_date)) {
    count++
    const next = parseLocalDate(date)
    next.setDate(next.getDate() + 1)
    date = paymentOnOrAfter(schedule, dateToString(next))
  }
  return count
}

/**
 * The days a first date can stand for. 28 February can be the start of "every
 * 31st", so there the user has to say which.
 */
export function payDayChoices(
  first_date: string,
  frequency: Frequency,
): number[] {
  const date = parseLocalDate(first_date)
  const day = date.getDate()
  const isFebruary = date.getMonth() === 1
  if (day < daysInMonth(date.getFullYear(), date.getMonth())) return [day]
  // Every year in the same month: only February has another length.
  const last = frequency === 'monthly' ? 31 : isFebruary ? 29 : day
  return Array.from({ length: last - day + 1 }, (_, i) => day + i)
}

export function isValidDate(date: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= MIN_DATE && date <= MAX_DATE
  )
}

/** With the year, as the next payment can be a year away. */
export function formatFullDate(date: string) {
  return parseLocalDate(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/** "Monthly on day 31" or "Yearly on Feb 29". */
export function describeSchedule({
  frequency,
  first_date,
  pay_day,
}: Schedule): string {
  if (frequency === 'monthly') return `Monthly on day ${pay_day}`
  const month = parseLocalDate(first_date).toLocaleDateString('en-US', {
    month: 'short',
  })
  return `Yearly on ${month} ${pay_day}`
}
