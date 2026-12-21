import { dateToString } from '#/components/expenses/types'
import { colorPaint, getMonthEvents } from '#/components/calendar/events'
import type { CalendarEvent, EventColor } from '#/components/calendar/events'
import type { HolidayScope } from '#/components/calendar/holidays'
import { getMonthHolidays } from '#/components/calendar/month'
import { SCOPE_DOTS, SCOPE_STYLES } from '#/components/calendar/scope-styles'

/** An event's own color, or who gets the holiday off. */
export type ItemColor = { event: EventColor } | { holiday: HolidayScope }

export interface UpcomingItem {
  /** First day, `YYYY-MM-DD`. */
  date: string
  title: string
  kind: 'event' | 'holiday'
  color: ItemColor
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
        color: { event: event.color },
      })),
    ...getMonthHolidays(month)
      .filter((holiday) => holiday.date >= from)
      .map((holiday) => ({
        date: holiday.date,
        title: holiday.name,
        kind: 'holiday' as const,
        color: { holiday: holiday.scope },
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
  color: ItemColor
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
      color: { holiday: holiday.scope },
    }))
  const todays = getMonthEvents(events, today)
    .filter(({ start, end }) => start <= day && day <= end)
    .map(({ event }) => ({
      title: event.title,
      kind: 'event' as const,
      time: event.start_time?.slice(0, 5) ?? null,
      color: { event: event.color },
    }))
  return [...holidays, ...todays]
}

/** Paints an item as the calendar does: a tint (`soft`) or a dot (`solid`). */
export function itemPaint(color: ItemColor, tone: 'solid' | 'soft') {
  if ('event' in color) return colorPaint(color.event, tone)
  const styles = tone === 'soft' ? SCOPE_STYLES : SCOPE_DOTS
  return { className: styles[color.holiday], style: undefined }
}
