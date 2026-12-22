import { useQuery } from '@tanstack/react-query'
import { Calendar } from 'lucide-react'

import { WidgetCard } from './widget-card'
import type { WidgetProps } from './registry'
import { ErrorAlert } from '#/components/error-alert'
import { getUpcoming, itemPaint } from './upcoming'
import { parseLocalDate } from '#/components/expenses/types'
import { useToday } from '#/hooks/use-today'
import { calendarEventsQueryOptions } from '#/queries/calendar-events'

const SHOWN = { 1: 3, 2: 5 }

export function UpcomingWidget({ columns }: WidgetProps) {
  const {
    data: events,
    isPending,
    isLoadingError,
    refetch,
  } = useQuery(calendarEventsQueryOptions)
  const today = useToday()
  const items = isPending
    ? []
    : getUpcoming(events ?? [], today, SHOWN[columns])

  return (
    <WidgetCard title="Upcoming" icon={Calendar} to="/calendar">
      {isPending ? (
        <div className="skeleton h-full rounded-xl" />
      ) : isLoadingError ? (
        <ErrorAlert
          message="Couldn't load your events."
          onRetry={() => void refetch()}
        />
      ) : items.length === 0 ? (
        <p className="py-2 text-center text-sm text-base-content/70">
          Nothing coming up.
        </p>
      ) : (
        <ul className="min-h-0 space-y-2 overflow-y-auto">
          {items.map((item) => {
            const day = parseLocalDate(item.date)
            const paint = itemPaint(item.color, 'soft')
            return (
              <li
                key={`${item.kind}-${item.date}-${item.title}`}
                className="flex items-center gap-3"
              >
                <div
                  className={`flex w-11 shrink-0 flex-col items-center rounded-xl py-0.5 ${paint.className}`}
                  style={paint.style}
                >
                  <span className="text-base font-bold tabular-nums">
                    {day.getDate()}
                  </span>
                  <span className="text-xs text-base-content/70">
                    {day.toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  {item.kind === 'holiday' && (
                    <p className="text-xs text-base-content/70">Holiday</p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </WidgetCard>
  )
}
