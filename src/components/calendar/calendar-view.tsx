import { useQuery } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useAuth } from '#/components/auth-provider'
import { dateToString, getMonthYear } from '#/components/expenses/types'
import { calendarEventsQueryOptions } from '#/queries/calendar-events'
import { getMonthEvents } from './events'
import { EventsSection } from './events-section'
import { HolidayList } from './holiday-list'
import { YEAR_NOTES } from './holidays'
import { MonthGrid } from './month-grid'
import { COVERED_YEARS, getMonthHolidays } from './month'

export function CalendarView() {
  // Read on the client only: the server's date can differ from the user's.
  const [today, setToday] = useState<Date | null>(null)
  const [offset, setOffset] = useState(0)

  const [selected, setSelected] = useState<string | null>(null)
  const { isAuthenticated } = useAuth()
  const events = useQuery({
    ...calendarEventsQueryOptions,
    enabled: isAuthenticated,
  })

  useEffect(() => setToday(new Date()), [])

  if (!today) {
    return (
      <div className="flex justify-center py-16">
        <span className="loading loading-spinner" aria-label="Loading" />
      </div>
    )
  }

  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)
  const year = month.getFullYear()
  const holidays = getMonthHolidays(month)
  const occurrences = isAuthenticated
    ? getMonthEvents(events.data ?? [], month)
    : []
  // A new event starts on the tapped day, else today, else the 1st.
  const monthPrefix = dateToString(month).slice(0, 7)
  const defaultDate =
    [selected, dateToString(today)].find((d) => d?.startsWith(monthPrefix)) ??
    dateToString(month)
  const hasData = COVERED_YEARS.includes(year)
  const note = hasData
    ? YEAR_NOTES[year]
    : `No holiday data for ${year}. Only ${COVERED_YEARS.join(' and ')} are covered.`

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-6 md:py-8 lg:max-w-5xl">
      <h1 className="sr-only">Calendar</h1>

      {note && (
        <div role="status" className="alert alert-soft alert-warning text-sm">
          <Info className="size-4 shrink-0" aria-hidden="true" />
          <span className="text-base-content">{note}</span>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr] lg:items-start">
        <section className="rounded-2xl border border-base-200 bg-base-100 p-2 shadow-xs md:p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setOffset(offset - 1)}
                className="btn btn-ghost btn-sm btn-square"
                aria-label="Previous month"
              >
                <ChevronLeft className="size-5" />
              </button>
              <h2
                aria-live="polite"
                className="min-w-36 text-center text-base font-bold md:text-lg"
              >
                {getMonthYear(month)}
              </h2>
              <button
                onClick={() => setOffset(offset + 1)}
                className="btn btn-ghost btn-sm btn-square"
                aria-label="Next month"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
            <button
              onClick={() => setOffset(0)}
              disabled={offset === 0}
              className="btn btn-soft btn-xs md:btn-sm"
            >
              Today
            </button>
          </div>
          <MonthGrid
            month={month}
            today={dateToString(today)}
            holidays={holidays}
            events={occurrences}
            selected={selected}
            onSelect={setSelected}
          />
        </section>

        <div className="space-y-4">
          <EventsSection
            occurrences={occurrences}
            isLoading={events.isLoading}
            isError={events.isError}
            defaultDate={defaultDate}
          />

          <section className="space-y-3 rounded-2xl border border-base-200 bg-base-100 p-4 shadow-xs md:p-5">
            <h2 className="font-display text-xl">Public holidays</h2>
            {hasData ? (
              <HolidayList holidays={holidays} />
            ) : (
              <p className="text-sm text-base-content/60">
                Holidays for {year} are not available.
              </p>
            )}
            <p className="border-t border-base-200 pt-3 text-xs text-base-content/50">
              Private employers set their own list of at least 13 days,
              including Labour Day.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
