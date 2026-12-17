import { parseLocalDate } from '#/components/expenses/types'

export interface CalendarEvent {
  id: number
  user_id: string
  title: string
  /** `YYYY-MM-DD` */
  date: string
  note: string
  repeats_yearly: boolean
  created_at: string
}

/** Fields the event form submits. */
export type EventInput = Pick<
  CalendarEvent,
  'title' | 'date' | 'note' | 'repeats_yearly'
>

/** An event on the day it falls in the month being shown. */
export interface EventOccurrence {
  /** `YYYY-MM-DD` */
  date: string
  event: CalendarEvent
}

/**
 * A yearly event shows from its first year on. One on 29 February only shows
 * in leap years.
 */
export function getMonthEvents(
  events: CalendarEvent[],
  month: Date,
): EventOccurrence[] {
  const year = month.getFullYear()
  const index = month.getMonth()

  return events
    .flatMap((event) => {
      const first = parseLocalDate(event.date)
      if (first.getMonth() !== index) return []
      const yearMatches = event.repeats_yearly
        ? year >= first.getFullYear()
        : year === first.getFullYear()
      if (!yearMatches) return []
      const day = first.getDate()
      if (new Date(year, index, day).getMonth() !== index) return []
      const date = `${year}-${event.date.slice(5)}`
      return [{ date, event }]
    })
    .sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        a.event.title.localeCompare(b.event.title),
    )
}
