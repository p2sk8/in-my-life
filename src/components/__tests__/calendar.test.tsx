import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { CalendarView } from '../calendar/calendar-view'
import { HOLIDAYS } from '../calendar/holidays'
import {
  COVERED_YEARS,
  getMonthHolidays,
  getMonthWeeks,
} from '../calendar/month'
import { describeWhen, getMonthEvents } from '../calendar/events'
import type { CalendarEvent } from '../calendar/events'
import { dateToString, parseLocalDate } from '../expenses/types'
import { createFakeSupabase } from './pages/fake-supabase'
import { renderPage, stubBrowserApis } from './pages/render-page'

const fake = vi.hoisted((): { client: unknown; signedIn: boolean } => ({
  client: null,
  signedIn: false,
}))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('#/components/auth-provider', () => ({
  useAuth: () => ({ isAuthenticated: fake.signedIn, isPending: false }),
}))
vi.mock('@tanstack/react-router', () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}))

const db = createFakeSupabase()
fake.client = db

const event = (
  id: number,
  title: string,
  date: string,
  repeats_yearly = false,
): CalendarEvent => ({
  id,
  title,
  date,
  repeats_yearly,
  end_date: null,
  start_time: null,
  end_time: null,
  color: 'primary',
  tag_ids: [],
  note: '',
  user_id: '1',
  created_at: '',
})

// Role queries over the whole month grid are slow on a busy machine or CI.
vi.setConfig({ testTimeout: 20_000 })

describe('month helpers', () => {
  it('lays a month out in Sunday-first weeks', () => {
    const weeks = getMonthWeeks(new Date(2026, 11, 1))
    expect(weeks).toHaveLength(5)
    expect(weeks[0]).toEqual([
      null,
      null,
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
    ])
    expect(weeks[4][4]).toBe('2026-12-31')
    expect(weeks[4][5]).toBeNull()
  })

  it('returns only that month’s holidays', () => {
    expect(getMonthHolidays(new Date(2026, 11, 1)).map((h) => h.date)).toEqual([
      '2026-12-05',
      '2026-12-07',
      '2026-12-10',
      '2026-12-16',
      '2026-12-31',
    ])
  })
})

describe('holiday data', () => {
  it('covers 2026 and 2027 with real dates in order', () => {
    expect(COVERED_YEARS).toEqual([2026, 2027])
    const dates = HOLIDAYS.map((h) => h.date)
    expect(dates).toEqual([...dates].sort())
    for (const date of dates) {
      expect(dateToString(parseLocalDate(date))).toBe(date)
    }
  })

  it('puts substitute days on weekdays', () => {
    for (const h of HOLIDAYS.filter((x) => x.name.startsWith('Substitute'))) {
      expect([0, 6]).not.toContain(parseLocalDate(h.date).getDay())
    }
  })
})

describe('CalendarView', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    fake.signedIn = false
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 16, 9))
  })
  afterEach(() => vi.useRealTimers())

  it('shows this month with today marked and holidays listed', () => {
    renderPage(CalendarView)
    expect(screen.getByText('December 2026')).toBeInTheDocument()
    expect(
      screen.getByRole('cell', { current: 'date' }).querySelector('time'),
    ).toHaveAttribute('datetime', '2026-12-16')
    expect(screen.getByText('วันรัฐธรรมนูญ')).toBeInTheDocument()
  })

  it('moves between months and says who a holiday applies to', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    // Look the button up once: role queries over the whole grid are slow.
    const next = screen.getByRole('button', { name: 'Next month' })
    for (let i = 0; i < 5; i++) {
      await user.click(next)
    }
    expect(screen.getByText('May 2027')).toBeInTheDocument()
    expect(screen.getAllByText('Banks & private, not government')).toHaveLength(
      2,
    )
    expect(screen.getByRole('status')).toHaveTextContent('not announced yet')

    await user.click(screen.getByRole('button', { name: 'Today' }))
    expect(screen.getByText('December 2026')).toBeInTheDocument()
  })

  it('shows the color legend only after the info button is clicked', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    const info = screen.getByRole('button', { name: 'Color legend' })
    expect(screen.queryByText('Government only')).toBeNull()

    await user.click(info)
    expect(screen.getByText('Government only')).toBeInTheDocument()

    await user.click(info)
    expect(screen.queryByText('Government only')).toBeNull()
  })

  it('says when a year has no data', () => {
    vi.setSystemTime(new Date(2028, 0, 10))
    renderPage(CalendarView)
    expect(screen.getByRole('status')).toHaveTextContent(
      'No holiday data for 2028',
    )
    expect(screen.queryByText('No holidays this month.')).toBeNull()
  })
})

describe('getMonthEvents', () => {
  const events = [
    event(1, 'Trip', '2026-12-20'),
    event(2, 'Birthday', '2024-12-03', true),
    event(3, 'Leap', '2024-02-29', true),
  ]

  it('repeats yearly events from their first year', () => {
    expect(
      getMonthEvents(events, new Date(2027, 11, 1)).map((o) => o.start),
    ).toEqual(['2027-12-03'])
    expect(getMonthEvents(events, new Date(2023, 11, 1))).toEqual([])
  })

  it('shows 29 February only in leap years', () => {
    expect(getMonthEvents(events, new Date(2027, 1, 1))).toEqual([])
    expect(getMonthEvents(events, new Date(2028, 1, 1))).toHaveLength(1)
  })
})

describe('CalendarView events', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    db.tables.calendar_events = [{ ...event(1, 'Trip', '2026-12-20') }]
    fake.signedIn = true
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 16, 9))
  })
  afterEach(() => vi.useRealTimers())

  it('asks signed-out users to sign in', () => {
    fake.signedIn = false
    renderPage(CalendarView)
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add event' })).toBeNull()
  })

  it('adds an event on the tapped day', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    await screen.findByRole('button', { name: /Edit Trip/ })

    await user.click(screen.getByRole('button', { name: '24' }))
    await user.click(screen.getByRole('button', { name: 'Add event' }))
    expect(screen.getByLabelText('Date')).toHaveValue('2026-12-24')
    await user.type(screen.getByLabelText('Title'), 'Dinner')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(
      await screen.findByRole('button', { name: /Edit Dinner/ }),
    ).toBeInTheDocument()
  })

  it('edits and deletes an event', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)

    await user.click(await screen.findByRole('button', { name: /Edit Trip/ }))
    await user.clear(screen.getByLabelText('Title'))
    await user.type(screen.getByLabelText('Title'), 'Holiday trip')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await user.click(
      await screen.findByRole('button', { name: /Edit Holiday trip/ }),
    )
    // Once in the edit form, then once to confirm.
    await user.click(screen.getByRole('button', { name: 'Delete' }))
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    expect(await screen.findByText('No events this month.')).toBeInTheDocument()
  })
})

describe('events with times and several days', () => {
  const trip = {
    ...event(1, 'Trip', '2026-12-30', true),
    end_date: '2027-01-02',
  }

  it('shows a run in every month it touches', () => {
    for (const month of [new Date(2027, 11, 1), new Date(2028, 0, 1)]) {
      expect(getMonthEvents([trip], month)).toMatchObject([
        { start: '2027-12-30', end: '2028-01-02' },
      ])
    }
    expect(getMonthEvents([trip], new Date(2026, 0, 1))).toEqual([])
  })

  it('describes times and ranges', () => {
    const timed = {
      ...event(2, 'Call', '2026-12-20'),
      start_time: '09:00:00',
      end_time: '10:30:00',
    }
    const [call] = getMonthEvents([timed], new Date(2026, 11, 1))
    expect(describeWhen(call)).toBe('09:00 – 10:30')
    const [run] = getMonthEvents([trip], new Date(2026, 11, 1))
    expect(describeWhen(run)).toBe('30 Dec – 2 Jan')
  })
})

describe('CalendarView month jumping and event details', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    fake.signedIn = true
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 16, 9))
  })
  afterEach(() => vi.useRealTimers())

  it('jumps to a picked month', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    await user.click(screen.getByRole('button', { name: 'December 2026' }))
    await user.click(screen.getByRole('button', { name: 'Next year' }))
    await user.click(screen.getByRole('button', { name: 'Apr' }))
    expect(
      screen.getByRole('button', { name: 'April 2027' }),
    ).toBeInTheDocument()
  })

  it('changes month on a sideways swipe only', () => {
    renderPage(CalendarView)
    const grid = screen.getByRole('table')
    const swipe = (x: number, y: number) => {
      fireEvent.touchStart(grid, { touches: [{ clientX: 200, clientY: 200 }] })
      fireEvent.touchEnd(grid, {
        changedTouches: [{ clientX: 200 + x, clientY: 200 + y }],
      })
    }

    swipe(-20, 0)
    swipe(-80, 200)
    expect(screen.getByText('December 2026')).toBeInTheDocument()
    swipe(-100, 10)
    expect(screen.getByText('January 2027')).toBeInTheDocument()
    swipe(100, 10)
    expect(screen.getByText('December 2026')).toBeInTheDocument()
  })

  it('saves times, an end date and a color', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    await user.click(screen.getByRole('button', { name: 'Add event' }))
    await user.type(screen.getByLabelText('Title'), 'Camp')
    fireEvent.change(screen.getByLabelText('End date (optional)'), {
      target: { value: '2026-12-18' },
    })
    await user.click(screen.getByLabelText('All day'))
    fireEvent.change(screen.getByLabelText('Start time'), {
      target: { value: '08:00' },
    })
    await user.click(screen.getByLabelText('accent'))
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(await screen.findByText('16 Dec 08:00 – 18 Dec')).toBeInTheDocument()
    expect(db.tables.calendar_events[0]).toMatchObject({
      end_date: '2026-12-18',
      start_time: '08:00',
      end_time: null,
      color: 'accent',
    })
  })

  it('blocks an end date before the start', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    await user.click(screen.getByRole('button', { name: 'Add event' }))
    await user.type(screen.getByLabelText('Title'), 'Camp')
    fireEvent.change(screen.getByLabelText('End date (optional)'), {
      target: { value: '2026-12-01' },
    })
    expect(screen.getByRole('alert')).toHaveTextContent('end date is before')
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
  })
})

describe('CalendarView day details', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    db.tables.calendar_events = [
      { ...event(1, 'Trip', '2026-12-20') },
      { ...event(2, 'Dentist', '2026-12-10') },
    ]
    fake.signedIn = true
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 16, 9))
  })
  afterEach(() => vi.useRealTimers())

  it('shows only what is on the tapped day until it is tapped again', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    await screen.findByRole('button', { name: /Edit Trip/ })

    const day = within(screen.getByRole('table')).getByRole('button', {
      name: /^10/,
    })
    await user.click(day)
    expect(
      screen.getByRole('heading', { name: 'Thu 10 Dec' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /Edit Dentist/ }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Edit Trip/ })).toBeNull()
    // Listed once: the month's holiday list gives way to the day's.
    expect(screen.getAllByText('วันรัฐธรรมนูญ')).toHaveLength(1)

    await user.click(day)
    expect(
      screen.getByRole('button', { name: /Edit Trip/ }),
    ).toBeInTheDocument()
  })
})

describe('CalendarView tags', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    fake.signedIn = true
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 16, 9))
  })
  afterEach(() => vi.useRealTimers())

  it('saves a custom color picked with the color picker', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    await user.click(screen.getByRole('button', { name: 'Add event' }))
    await user.type(screen.getByLabelText('Title'), 'Trip')
    fireEvent.change(screen.getByLabelText('Custom color'), {
      target: { value: '#ff8800' },
    })
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await screen.findByRole('button', { name: /Edit Trip/ })
    expect(db.tables.calendar_events[0]).toMatchObject({ color: '#ff8800' })

    // The color now shows up as a past choice in a new form.
    await user.click(screen.getByRole('button', { name: 'Add event' }))
    expect(
      await screen.findByLabelText('Used color #ff8800'),
    ).toBeInTheDocument()
  })

  it('creates a tag with an icon and color while adding an event', async () => {
    const user = userEvent.setup()
    renderPage(CalendarView)
    await user.click(screen.getByRole('button', { name: 'Add event' }))
    await user.type(screen.getByLabelText('Title'), 'Party')
    await user.click(screen.getByRole('button', { name: 'New tag' }))
    await user.type(screen.getByLabelText('Tag name'), 'Family')
    await user.click(screen.getByRole('button', { name: 'cake icon' }))
    await user.click(screen.getAllByLabelText('accent')[1])
    await user.click(screen.getByRole('button', { name: 'Save tag' }))
    expect(
      await screen.findByRole('button', { name: 'Family', pressed: true }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await screen.findByRole('button', { name: /Edit Party/ })
    expect(db.tables.calendar_tags[0]).toMatchObject({
      name: 'Family',
      icon: 'cake',
      color: 'accent',
    })
    expect(db.tables.calendar_event_tags).toHaveLength(1)
    expect(screen.getByText('Family')).toBeInTheDocument()

    // Untag it again.
    await user.click(screen.getByRole('button', { name: /Edit Party/ }))
    await user.click(screen.getByRole('button', { name: 'Family' }))
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await vi.waitFor(() =>
      expect(db.tables.calendar_event_tags).toHaveLength(0),
    )
  })

  it('renames and deletes a tag', async () => {
    db.tables.calendar_tags = [
      { id: 1, name: 'Work', icon: 'briefcase', color: 'info' },
    ]
    const user = userEvent.setup()
    renderPage(CalendarView)
    await user.click(screen.getByRole('button', { name: 'Manage tags' }))
    await user.click(
      await screen.findByRole('button', { name: 'Edit tag Work' }),
    )
    await user.clear(screen.getByLabelText('Tag name'))
    await user.type(screen.getByLabelText('Tag name'), 'Office{Enter}')

    await user.click(
      await screen.findByRole('button', { name: 'Delete tag Office' }),
    )
    await user.click(screen.getByRole('button', { name: 'Delete Office?' }))
    expect(await screen.findByText('No tags yet.')).toBeInTheDocument()
  })
})
