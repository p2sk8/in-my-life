import { dateToString, parseLocalDate } from '#/components/expenses/types'

export const EVENT_COLORS = [
  'primary',
  'secondary',
  'accent',
  'success',
  'info',
] as const

/** Colors still stored on older events and tags; shown but not offered. */
const LEGACY_COLORS = ['red', 'orange', 'yellow', 'brown', 'slate'] as const

/** A named color, or a custom one picked by the user as `#rrggbb`. */
export type EventColor =
  (typeof EVENT_COLORS)[number] | (typeof LEGACY_COLORS)[number] | `#${string}`

const HEX_COLOR = /^#[0-9a-f]{6}$/i

export function isCustomColor(color: string): color is `#${string}` {
  return HEX_COLOR.test(color)
}

const EVENT_COLOR_STYLES: Record<
  Exclude<EventColor, `#${string}`>,
  { solid: string; soft: string }
> = {
  primary: { solid: 'bg-primary', soft: 'tint-primary/15' },
  secondary: { solid: 'bg-secondary', soft: 'tint-secondary/15' },
  accent: { solid: 'bg-accent', soft: 'tint-accent/15' },
  success: { solid: 'bg-success', soft: 'tint-success/15' },
  info: { solid: 'bg-info', soft: 'tint-info/15' },
  // Legacy fixed hues, the same in every theme.
  red: { solid: 'bg-red-500', soft: 'tint-red-500/15' },
  orange: { solid: 'bg-orange-500', soft: 'tint-orange-500/15' },
  yellow: { solid: 'bg-yellow-400', soft: 'tint-yellow-400/20' },
  brown: { solid: 'bg-amber-800', soft: 'tint-amber-800/15' },
  slate: { solid: 'bg-slate-500', soft: 'tint-slate-500/15' },
}

/** Class and inline style that paint a dot (`solid`) or a tint (`soft`). */
export function colorPaint(color: EventColor, tone: 'solid' | 'soft') {
  if (isCustomColor(color)) {
    const value =
      tone === 'solid'
        ? color
        : `color-mix(in srgb, ${color} 15%, var(--color-base-100))`
    return { className: '', style: { backgroundColor: value } }
  }
  const named = EVENT_COLOR_STYLES[color] as
    (typeof EVENT_COLOR_STYLES)[keyof typeof EVENT_COLOR_STYLES] | undefined
  return {
    className: (named ?? EVENT_COLOR_STYLES.primary)[tone],
    style: undefined,
  }
}

export interface CalendarEvent {
  id: number
  user_id: string
  title: string
  /** First day, `YYYY-MM-DD`. */
  date: string
  /** Last day of an event spanning several days, else null. */
  end_date: string | null
  /** `HH:MM` or `HH:MM:SS`; null for an all-day event. */
  start_time: string | null
  end_time: string | null
  color: EventColor
  note: string
  repeats_yearly: boolean
  tag_ids: number[]
  created_at: string
}

/** Fields the event form submits. */
export type EventInput = Pick<
  CalendarEvent,
  | 'title'
  | 'date'
  | 'end_date'
  | 'start_time'
  | 'end_time'
  | 'color'
  | 'note'
  | 'repeats_yearly'
  | 'tag_ids'
>

/** One run of an event that touches the month being shown. */
export interface EventOccurrence {
  /** First and last day of this run, `YYYY-MM-DD`. */
  start: string
  end: string
  event: CalendarEvent
}

export const MAX_EVENT_DAYS = 365

export const daysBetween = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / 86_400_000)

/**
 * A yearly event shows from its first year on. One starting on 29 February
 * only shows in leap years.
 */
export function getMonthEvents(
  events: CalendarEvent[],
  month: Date,
): EventOccurrence[] {
  const year = month.getFullYear()
  const index = month.getMonth()
  const monthStart = dateToString(new Date(year, index, 1))
  const monthEnd = dateToString(new Date(year, index + 1, 0))

  return events
    .flatMap((event) => {
      const first = parseLocalDate(event.date)
      const length = event.end_date
        ? daysBetween(first, parseLocalDate(event.end_date))
        : 0
      // A run lasts at most a year, so it starts this year or the one before.
      const years = event.repeats_yearly
        ? [year - 1, year].filter((y) => y >= first.getFullYear())
        : [first.getFullYear()]

      return years.flatMap((y) => {
        const from = new Date(y, first.getMonth(), first.getDate())
        if (from.getMonth() !== first.getMonth()) return []
        const start = dateToString(from)
        const end = dateToString(
          new Date(y, from.getMonth(), from.getDate() + length),
        )
        if (end < monthStart || start > monthEnd) return []
        return [{ start, end, event }]
      })
    })
    .sort(
      (a, b) =>
        a.start.localeCompare(b.start) ||
        (a.event.start_time ?? '').localeCompare(b.event.start_time ?? '') ||
        a.event.title.localeCompare(b.event.title),
    )
}

/** "09:00 – 10:30", "20 Dec – 2 Jan", or both; empty for a single all-day. */
export function describeWhen({ start, end, event }: EventOccurrence): string {
  const day = (date: string) =>
    parseLocalDate(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
    })
  const time = (value: string | null) => value?.slice(0, 5)
  const from = time(event.start_time)
  const to = time(event.end_time)

  if (start === end) return [from, to].filter(Boolean).join(' – ')
  return [
    [day(start), from].filter(Boolean).join(' '),
    [day(end), to].filter(Boolean).join(' '),
  ].join(' – ')
}
