import { parseLocalDate } from '#/components/expenses/types'
import { colorPaint } from './events'
import type { EventOccurrence } from './events'
import type { Holiday } from './holidays'
import { getMonthWeeks } from './month'
import { SCOPE_STYLES } from './scope-styles'

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

interface MonthGridProps {
  month: Date
  today: string
  holidays: Holiday[]
  events: EventOccurrence[]
  selected: string | null
  onSelect: (date: string) => void
}

export function MonthGrid({
  month,
  today,
  holidays,
  events,
  selected,
  onSelect,
}: MonthGridProps) {
  return (
    <table className="w-full table-fixed border-separate border-spacing-0.5 md:border-spacing-1">
      <thead>
        <tr>
          {WEEKDAYS.map((day) => (
            <th
              key={day}
              scope="col"
              abbr={day}
              className="pb-1 text-xs font-medium text-base-content/65"
            >
              {day.slice(0, 2)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {getMonthWeeks(month).map((week, i) => (
          <tr key={i}>
            {week.map((date, j) => {
              if (!date) return <td key={j} />
              const onDay = holidays.filter((h) => h.date === date)
              // A day shared by several holidays takes the widest scope.
              const main = onDay.find((h) => h.scope === 'all') ?? onDay.at(0)
              const dayEvents = events.filter(
                (e) => e.start <= date && date <= e.end,
              )
              const titles = dayEvents.map((e) => e.event.title)
              const names = [...onDay.map((h) => h.name), ...titles].join(', ')
              const isToday = date === today
              const isWeekend = j === 0 || j === 6
              return (
                <td
                  key={date}
                  aria-current={isToday ? 'date' : undefined}
                  title={names || undefined}
                  className={`h-11 rounded-xl text-center md:h-16 ${main ? SCOPE_STYLES[main.scope] : ''} ${date === selected ? 'outline-2 -outline-offset-2 outline-primary' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(date)}
                    aria-pressed={date === selected}
                    className="flex size-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl"
                  >
                    <time
                      dateTime={date}
                      className={`inline-flex size-7 items-center justify-center rounded-full text-sm tabular-nums md:size-9 md:text-base ${
                        isToday
                          ? 'bg-primary font-bold text-primary-content'
                          : main
                            ? 'font-semibold'
                            : isWeekend
                              ? 'text-base-content/60'
                              : ''
                      }`}
                    >
                      {parseLocalDate(date).getDate()}
                    </time>
                    {dayEvents.length > 0 && (
                      <span aria-hidden="true" className="flex gap-0.5">
                        {dayEvents.slice(0, 3).map((e) => {
                          const paint = colorPaint(e.event.color, 'solid')
                          return (
                            <span
                              key={`${e.event.id}-${e.start}`}
                              className={`size-2 rounded-full ${paint.className}`}
                              style={paint.style}
                            />
                          )
                        })}
                      </span>
                    )}
                    {names && <span className="sr-only">{names}</span>}
                  </button>
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
