import { colorPaint } from './events'
import { getCalendarIcon } from './tags'
import type { CalendarTag } from './tags'

export function TagChip({ tag }: { tag: CalendarTag }) {
  const Icon = getCalendarIcon(tag.icon)
  const paint = colorPaint(tag.color, 'soft')
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1 rounded-full px-2 py-0.5 text-xs ${paint.className}`}
      style={paint.style}
    >
      <Icon className="size-3 shrink-0" aria-hidden="true" />
      <span className="truncate">{tag.name}</span>
    </span>
  )
}
