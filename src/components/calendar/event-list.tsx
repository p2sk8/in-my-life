import { CalendarPlus, Repeat } from 'lucide-react'

import { DateRow } from '#/components/shared/date-row'
import { EmptyState } from '#/components/shared/empty-state'
import { colorPaint, describeWhen } from './events'
import type { CalendarEvent, EventOccurrence } from './events'
import { TagChip } from './tag-chip'
import type { CalendarTag } from './tags'

interface EventListProps {
  occurrences: EventOccurrence[]
  tags: CalendarTag[]
  emptyText: string
  onEdit: (event: CalendarEvent) => void
}

export function EventList({
  occurrences,
  tags,
  emptyText,
  onEdit,
}: EventListProps) {
  if (occurrences.length === 0) {
    return <EmptyState icon={CalendarPlus} text={emptyText} />
  }

  return (
    <ul className="divide-y divide-base-300">
      {occurrences.map((occurrence) => {
        const { start, event } = occurrence
        const when = describeWhen(occurrence)
        const paint = colorPaint(event.color, 'soft')
        return (
          <li key={`${event.id}-${start}`} className="py-1">
            <button
              type="button"
              onClick={() => onEdit(event)}
              className="-mx-2 w-[calc(100%+1rem)] cursor-pointer rounded-xl p-2 transition-colors duration-200 hover:bg-base-200 active:bg-base-200"
            >
              <DateRow
                date={start}
                tile={paint.className}
                tileStyle={paint.style}
              >
                <p className="text-sm font-semibold md:text-base">
                  <span className="sr-only">Edit</span> {event.title}
                  {event.repeats_yearly && (
                    <Repeat
                      className="ml-1.5 inline size-3.5 text-base-content/60"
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
                  <p className="text-xs whitespace-pre-line text-base-content/70 md:text-sm">
                    {event.note}
                  </p>
                )}
              </DateRow>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
