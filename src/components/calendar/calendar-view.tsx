import { useQuery } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { useAuth } from '#/components/auth-provider'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { Modal } from '#/components/modal'
import { dateToString, getMonthYear } from '#/components/expenses/types'
import { useSwipe } from '#/hooks/use-swipe'
import { useNewDay } from '#/hooks/use-today'
import { calendarEventsQueryOptions } from '#/queries/calendar-events'
import { CalendarSkeleton } from './calendar-skeleton'
import { getMonthEvents } from './events'
import { EventsSection } from './events-section'
import { HolidayList } from './holiday-list'
import { YEAR_NOTES } from './holidays'
import { Legend } from './legend'
import { MonthGrid } from './month-grid'
import { MonthPicker } from './month-picker'
import { COVERED_YEARS, getMonthHolidays } from './month'

export function CalendarView() {
  const { names } = useAppNames()
  // Read on the client only: the server's date can differ from the user's.
  const [today, setToday] = useState<Date | null>(null)
  const [offset, setOffset] = useState(0)

  const [selected, setSelected] = useState<string | null>(null)
  const { isAuthenticated } = useAuth()
  const events = useQuery({
    ...calendarEventsQueryOptions,
    enabled: isAuthenticated,
  })

  const pickerRef = useRef<HTMLDialogElement>(null)
  const [isPicking, setIsPicking] = useState(false)
  const swipe = useSwipe(
    () => setOffset((o) => o + 1),
    () => setOffset((o) => o - 1),
  )

  useEffect(() => setToday(new Date()), [])
  useNewDay(setToday)

  if (!today) return <CalendarSkeleton />

  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)
  const year = month.getFullYear()

  function closePicker() {
    setIsPicking(false)
    pickerRef.current?.close()
  }

  function pickMonth(picked: Date) {
    if (!today) return
    setOffset(
      (picked.getFullYear() - today.getFullYear()) * 12 +
        picked.getMonth() -
        today.getMonth(),
    )
    closePicker()
  }
  const holidays = getMonthHolidays(month)
  const occurrences = isAuthenticated
    ? getMonthEvents(events.data ?? [], month)
    : []
  const monthPrefix = dateToString(month).slice(0, 7)
  const selectedDay = selected?.startsWith(monthPrefix) ? selected : null
  // A new event starts on the tapped day, else today, else the 1st.
  const todayString = dateToString(today)
  const defaultDate =
    selectedDay ??
    (todayString.startsWith(monthPrefix) ? todayString : dateToString(month))
  const hasData = COVERED_YEARS.includes(year)
  const note = hasData
    ? YEAR_NOTES[year]
    : `No holiday data for ${year}. Only ${COVERED_YEARS.join(' and ')} are covered.`

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-6 md:py-8 lg:max-w-5xl">
      <h1 className="sr-only">{names.calendar}</h1>

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr] lg:items-start">
        <section
          {...swipe}
          className="touch-pan-y rounded-2xl lg:sticky lg:top-4 border border-base-200 bg-base-100 p-2 shadow-xs md:p-5"
        >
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
                <button
                  type="button"
                  onClick={() => {
                    setIsPicking(true)
                    pickerRef.current?.showModal()
                  }}
                  className="btn btn-ghost btn-sm text-base font-bold md:text-lg"
                  aria-haspopup="dialog"
                >
                  {getMonthYear(month)}
                </button>
              </h2>
              <button
                onClick={() => setOffset(offset + 1)}
                className="btn btn-ghost btn-sm btn-square"
                aria-label="Next month"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
            <div className="flex items-center gap-1">
              {offset !== 0 && (
                <button
                  onClick={() => setOffset(0)}
                  className="btn btn-soft btn-primary btn-xs md:btn-sm rounded-full"
                >
                  Today
                </button>
              )}
              <Legend />
            </div>
          </div>
          <MonthGrid
            month={month}
            today={dateToString(today)}
            holidays={holidays}
            events={occurrences}
            selected={selectedDay}
            onSelect={(date) => setSelected(date === selectedDay ? null : date)}
          />
        </section>

        <div className="space-y-4">
          <EventsSection
            selectedDay={selectedDay}
            dayHolidays={holidays.filter((h) => h.date === selectedDay)}
            onShowMonth={() => setSelected(null)}
            occurrences={
              selectedDay
                ? occurrences.filter(
                    (o) => o.start <= selectedDay && selectedDay <= o.end,
                  )
                : occurrences
            }
            isLoading={events.isLoading}
            isError={events.isLoadingError}
            onRetry={() => void events.refetch()}
            defaultDate={defaultDate}
          />

          {/* A tapped day lists its own holidays, so the month's are hidden. */}
          {!selectedDay && (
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
          )}

          {note && (
            <div
              role="status"
              className="flex gap-2 rounded-xl tint-warning/10 p-3 text-xs text-base-content/70"
            >
              <Info
                className="size-4 shrink-0 text-warning"
                aria-hidden="true"
              />
              <p>{note}</p>
            </div>
          )}
        </div>
      </div>

      <Modal
        dialogRef={pickerRef}
        onClose={() => setIsPicking(false)}
        boxClassName="max-w-xs"
      >
        {isPicking && <MonthPicker month={month} onPick={pickMonth} />}
      </Modal>
    </div>
  )
}
