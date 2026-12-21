import { dateToString } from '#/components/expenses/types'
import { getMonthEvents } from '#/components/calendar/events'
import type { CalendarEvent } from '#/components/calendar/events'
import { getMonthHolidays } from '#/components/calendar/month'

export interface UpcomingItem {
  /** First day, `YYYY-MM-DD`. */
  date: string
  title: string
  kind: 'event' | 'holiday'
}

/** Events and holidays from `today` on, within this month and the next. */
export function getUpcoming(
  events: CalendarEvent[],
  today: Date,
  limit = 5,
): UpcomingItem[] {
  const from = dateToString(today)
  const months = [
    new Date(today.getFullYear(), today.getMonth(), 1),
    new Date(today.getFullYear(), today.getMonth() + 1, 1),
  ]
  const items: UpcomingItem[] = months.flatMap((month) => [
    ...getMonthEvents(events, month)
      // A run that already began still counts until it ends.
      .filter(({ end }) => end >= from)
      .map(({ start, event }) => ({
        date: start < from ? from : start,
        title: event.title,
        kind: 'event' as const,
      })),
    ...getMonthHolidays(month)
      .filter((holiday) => holiday.date >= from)
      .map((holiday) => ({
        date: holiday.date,
        title: holiday.name,
        kind: 'holiday' as const,
      })),
  ])
  // A run touching both months appears twice.
  const unique = items.filter(
    (item, i) =>
      items.findIndex(
        (other) => other.title === item.title && other.date === item.date,
      ) === i,
  )
  return unique.sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit)
}

export interface TodayItem {
  title: string
  kind: 'event' | 'holiday'
  /** `HH:MM`, or null for an all-day event or a holiday. */
  time: string | null
}

/** What is on `today`: holidays first, then events by start time. */
export function getToday(events: CalendarEvent[], today: Date): TodayItem[] {
  const day = dateToString(today)
  const holidays = getMonthHolidays(today)
    .filter((holiday) => holiday.date === day)
    .map((holiday) => ({
      title: holiday.name,
      kind: 'holiday' as const,
      time: null,
    }))
  const todays = getMonthEvents(events, today)
    .filter(({ start, end }) => start <= day && day <= end)
    .map(({ event }) => ({
      title: event.title,
      kind: 'event' as const,
      time: event.start_time?.slice(0, 5) ?? null,
    }))
  return [...holidays, ...todays]
}
