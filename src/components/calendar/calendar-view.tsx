import { useQuery } from '@tanstack/react-query'
import { Info } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { useAuth } from '#/components/auth-provider'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { Modal } from '#/components/modal'
import { dateToString, getMonthYear } from '#/components/expenses/types'
import { CARD, Card } from '#/components/shared/card'
import { MonthNav } from '#/components/shared/month-nav'
import { Page } from '#/components/shared/page'
import { SectionTitle } from '#/components/shared/section-title'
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
    <Page width="wide">
      <h1 className="sr-only">{names.calendar}</h1>

      <div className="grid gap-4 md:grid-cols-[3fr_2fr] md:items-start">
        <section
          {...swipe}
          className={`touch-pan-y p-3 md:p-5 lg:sticky lg:top-20 ${CARD}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <MonthNav
              onPrev={() => setOffset(offset - 1)}
              onNext={() => setOffset(offset + 1)}
            >
              <h2 aria-live="polite">
                <button
                  type="button"
                  onClick={() => {
                    setIsPicking(true)
                    pickerRef.current?.showModal()
                  }}
                  className="btn btn-ghost h-10 rounded-xl px-1 text-base font-semibold whitespace-nowrap md:px-2 md:text-lg"
                  aria-haspopup="dialog"
                >
                  {getMonthYear(month)}
                </button>
              </h2>
            </MonthNav>
            <div className="flex items-center gap-1">
              {offset !== 0 && (
                <button
                  onClick={() => setOffset(0)}
                  className="btn btn-soft btn-primary btn-sm rounded-full"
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
            <Card as="section" className="space-y-1">
              <SectionTitle>Public holidays</SectionTitle>
              {hasData ? (
                <HolidayList holidays={holidays} />
              ) : (
                <p className="text-sm text-base-content/70">
                  Holidays for {year} are not available.
                </p>
              )}
              <p className="border-t border-base-300 pt-3 text-xs text-base-content/65">
                Private employers set their own list of at least 13 days,
                including Labour Day.
              </p>
            </Card>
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
    </Page>
  )
}
