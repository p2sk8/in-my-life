import { CalendarPlus, Pencil, Repeat, Trash2 } from 'lucide-react'

import { parseLocalDate } from '#/components/expenses/types'
import { colorPaint, describeWhen } from './events'
import type { CalendarEvent, EventOccurrence } from './events'
import { TagChip } from './tag-chip'
import type { CalendarTag } from './tags'

interface EventListProps {
  occurrences: EventOccurrence[]
  tags: CalendarTag[]
  emptyText: string
  onEdit: (event: CalendarEvent) => void
  onDelete: (id: number, title: string) => void
}

export function EventList({
  occurrences,
  tags,
  emptyText,
  onEdit,
  onDelete,
}: EventListProps) {
  if (occurrences.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-base-300 py-5 text-base-content/50">
        <CalendarPlus className="size-6" aria-hidden="true" />
        <p className="text-sm">{emptyText}</p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {occurrences.map((occurrence) => {
        const { start, event } = occurrence
        const day = parseLocalDate(start)
        const when = describeWhen(occurrence)
        const paint = colorPaint(event.color, 'soft')
        return (
          <li key={`${event.id}-${start}`} className="flex items-start gap-3">
            <div
              className={`flex w-12 shrink-0 flex-col items-center rounded-lg py-1 ${paint.className}`}
              style={paint.style}
            >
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
              {when && (
                <p className="text-xs tabular-nums text-base-content/80 md:text-sm">
                  {when}
                </p>
              )}
              {event.tag_ids.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1">
                  {tags
                    .filter((tag) => event.tag_ids.includes(tag.id))
                    .map((tag) => (
                      <TagChip key={tag.id} tag={tag} />
                    ))}
                </div>
              )}
              {event.note && (
                <p className="text-xs whitespace-pre-line text-base-content/60 md:text-sm">
                  {event.note}
                </p>
              )}
            </div>
            <button
              onClick={() => onEdit(event)}
              className="btn btn-ghost btn-sm btn-square text-base-content/60"
              aria-label={`Edit ${event.title}`}
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              onClick={() => onDelete(event.id, event.title)}
              className="btn btn-ghost btn-sm btn-square text-base-content/40 hover:text-error"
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
