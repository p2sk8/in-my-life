import { Pencil, Repeat, Trash2 } from 'lucide-react'

import { parseLocalDate } from '#/components/expenses/types'
import type { CalendarEvent, EventOccurrence } from './events'

interface EventListProps {
  occurrences: EventOccurrence[]
  onEdit: (event: CalendarEvent) => void
  onDelete: (id: number, title: string) => void
}

export function EventList({ occurrences, onEdit, onDelete }: EventListProps) {
  if (occurrences.length === 0) {
    return <p className="text-sm text-base-content/60">No events this month.</p>
  }

  return (
    <ul className="space-y-2">
      {occurrences.map(({ date, event }) => {
        const day = parseLocalDate(date)
        return (
          <li key={event.id} className="flex items-start gap-3">
            <div className="flex w-12 shrink-0 flex-col items-center rounded-lg bg-primary/15 py-1">
              <span className="text-base font-bold tabular-nums">
                {day.getDate()}
              </span>
              <span className="text-xs text-base-content/60">
                {day.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
            </div>
            <div className="min-w-0 flex-1 break-words">
              <p className="text-sm font-semibold md:text-base">
                {event.title}
                {event.repeats_yearly && (
                  <Repeat
                    className="ml-1.5 inline size-3.5 text-base-content/50"
                    aria-label="Repeats every year"
                  />
                )}
              </p>
              {event.note && (
                <p className="text-xs whitespace-pre-line text-base-content/60 md:text-sm">
                  {event.note}
                </p>
              )}
            </div>
            <button
              onClick={() => onEdit(event)}
              className="btn btn-ghost btn-xs btn-square"
              aria-label={`Edit ${event.title}`}
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              onClick={() => onDelete(event.id, event.title)}
              className="btn btn-ghost btn-xs btn-square text-error"
              aria-label={`Delete ${event.title}`}
            >
              <Trash2 className="size-3.5" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
