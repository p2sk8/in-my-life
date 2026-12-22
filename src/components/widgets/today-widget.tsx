import { useQuery } from '@tanstack/react-query'
import { CalendarDays } from 'lucide-react'

import { WidgetCard } from './widget-card'
import type { WidgetProps } from './registry'
import { ErrorAlert } from '#/components/error-alert'
import { getToday, itemPaint } from './upcoming'
import { useToday } from '#/hooks/use-today'
import { calendarEventsQueryOptions } from '#/queries/calendar-events'

const SHOWN = { 1: 3, 2: 5 }

/** Today's date, and what is on the calendar for it. */
export function TodayWidget({ columns }: WidgetProps) {
  const {
    data: events,
    isPending,
    isLoadingError,
    refetch,
  } = useQuery(calendarEventsQueryOptions)
  const today = useToday()
  const items = getToday(events ?? [], today)
  const shown = items.slice(0, SHOWN[columns])

  return (
    <WidgetCard title="Today" icon={CalendarDays} to="/calendar">
      {/* Side by side, the date and the list do not fit in one column. */}
      <div
        className={
          columns === 1 ? 'flex flex-col gap-2' : 'flex items-start gap-4'
        }
      >
        <div className="shrink-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-error">
            {today.toLocaleDateString('en-US', { weekday: 'long' })}
          </p>
          <p className="text-5xl font-bold leading-none tabular-nums">
            {today.getDate()}
          </p>
          <p className="mt-1 text-xs text-base-content/60">
            {today.toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
        <div className={columns === 1 ? 'min-w-0' : 'min-w-0 flex-1'}>
          {isPending ? (
            <div className="skeleton h-12 rounded-xl" />
          ) : isLoadingError ? (
            <ErrorAlert
              message="Couldn't load your events."
              onRetry={() => void refetch()}
            />
          ) : items.length === 0 ? (
            <p className="text-sm text-base-content/50">Nothing today.</p>
          ) : (
            <ul className="space-y-1.5">
              {shown.map((item, i) => (
                <li
                  // Two events can have the same title.
                  key={`${item.kind}-${item.title}-${i}`}
                  className="flex items-start gap-2 text-sm"
                >
                  <span
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${itemPaint(item.color, 'solid').className}`}
                    style={itemPaint(item.color, 'solid').style}
                  />
                  <span className="min-w-0 flex-1 break-words">
                    {item.title}
                    {item.time && (
                      <span className="ml-1 text-xs text-base-content/50">
                        {item.time}
                      </span>
                    )}
                  </span>
                </li>
              ))}
              {items.length > shown.length && (
                <li className="text-xs text-base-content/50">
                  +{items.length - shown.length} more
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </WidgetCard>
  )
}
