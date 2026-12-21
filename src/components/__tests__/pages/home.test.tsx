import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ComponentType, ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route } from '../../../routes/index'
import { clearHomeCookies, writeHomeCookie } from '../../../lib/home-cookies'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted(
  (): { client: unknown; signedIn: boolean; isPending: boolean } => ({
    client: null,
    signedIn: true,
    isPending: false,
  }),
)
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('../../auth-provider', () => ({
  useAuth: () => ({
    isAuthenticated: fake.signedIn && !fake.isPending,
    isPending: fake.isPending,
  }),
}))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof Router>()),
  Link: ({ children }: { children: ReactNode }) => <a href="/">{children}</a>,
}))

// Outside the Start compiler the server branch runs, so give it the cookie.
vi.mock('@tanstack/react-start/server', () => ({
  getCookie: (name: string) =>
    document.cookie
      .split('; ')
      .find((part) => part.startsWith(`${name}=`))
      ?.slice(name.length + 1),
}))

const db = createFakeSupabase()
fake.client = db
const HomePage = Route.options.component as ComponentType

vi.setConfig({ testTimeout: 20_000 })

describe('Home page', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    fake.signedIn = true
    fake.isPending = false
    clearHomeCookies()
    // jsdom has no layout; report a size once, as browsers do on observing.
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(private callback: () => void) {}
        observe() {
          this.callback()
        }
        unobserve() {}
        disconnect() {}
      },
    )
  })

  it('adds an expense from the widget', async () => {
    const user = userEvent.setup()
    renderPage(HomePage)

    // The widget is loaded on demand, which can be slow on a busy machine.
    const amount = await screen.findByLabelText(
      'Amount',
      {},
      { timeout: 15_000 },
    )
    await user.type(amount, '120')
    await user.click(screen.getByRole('button', { name: 'Add expense' }))

    expect(await screen.findByText(/^Added/)).toHaveTextContent(
      'Added ฿120 expense.',
    )
    expect(db.tables.expenses).toMatchObject([{ amount: 120, type: 'expense' }])
  })

  it('shows the default widgets to a new user', async () => {
    renderPage(HomePage)
    for (const title of ['Quick add', 'Todos', 'This month', 'Upcoming']) {
      expect(
        await screen.findByRole('region', { name: title }, { timeout: 15_000 }),
      ).toBeInTheDocument()
    }
  })

  it('adds the Today widget with today’s date and events', async () => {
    const now = new Date()
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    db.tables.calendar_events = [
      {
        id: 7,
        user_id: 'u1',
        title: 'Dentist',
        date: today,
        end_date: null,
        start_time: '09:30:00',
        end_time: null,
        color: 'primary',
        note: '',
        repeats_yearly: false,
        created_at: '',
      },
    ]
    db.tables.home_layouts = [
      {
        id: 1,
        user_id: 'u1',
        columns: 2,
        widgets: [{ id: 'today', columns: 1 }],
      },
    ]
    renderPage(HomePage)
    const section = await screen.findByRole('region', { name: 'Today' })
    expect(await within(section).findByText('Dentist')).toBeInTheDocument()
    expect(within(section).getByText('09:30')).toBeInTheDocument()
    expect(within(section).getByText(String(now.getDate()))).toBeInTheDocument()
  })

  it('removes a widget and saves the layout', async () => {
    const user = userEvent.setup()
    renderPage(HomePage)
    await user.click(await screen.findByRole('button', { name: 'Edit' }))
    await user.click(screen.getByRole('button', { name: 'Remove Todos' }))

    await waitFor(() =>
      expect(db.tables.home_layouts[0].widgets).toEqual([
        { id: 'quick-expense', columns: 2 },
        { id: 'month-summary', columns: 1 },
        { id: 'upcoming', columns: 2 },
      ]),
    )
    expect(screen.queryByRole('region', { name: 'Todos' })).toBeNull()
  })

  it('adds a removed widget back in a chosen number of columns', async () => {
    db.tables.home_layouts = [
      {
        id: 1,
        user_id: 'u1',
        columns: 2,
        widgets: [{ id: 'upcoming', columns: 1 }],
      },
    ]
    const user = userEvent.setup()
    renderPage(HomePage)
    await user.click(await screen.findByRole('button', { name: 'Edit' }))
    await user.click(screen.getByRole('button', { name: 'Add widget' }))
    await user.click(
      screen.getByRole('button', { name: 'Add Todos in 2 columns' }),
    )

    await waitFor(() =>
      expect(db.tables.home_layouts).toMatchObject([
        {
          widgets: [
            { id: 'upcoming', columns: 1 },
            { id: 'todos', columns: 2 },
          ],
        },
      ]),
    )
    expect(db.tables.home_layouts).toHaveLength(1)
  })

  it('shows a saved layout in order, with its columns', async () => {
    db.tables.home_layouts = [
      {
        id: 1,
        user_id: 'u1',
        columns: 2,
        widgets: [
          { id: 'upcoming', columns: 2 },
          { id: 'ghost', columns: 1 },
          { id: 'todos', columns: 1 },
        ],
      },
    ]
    renderPage(HomePage)
    const sections = await screen.findAllByRole('region')
    expect(sections.map((s) => s.getAttribute('aria-label'))).toEqual([
      'Upcoming',
      'Todos',
    ])
    expect(sections[0]).toHaveClass('col-span-2')
    expect(sections[1]).not.toHaveClass('col-span-2')
  })

  it('resizes a widget while editing', async () => {
    const user = userEvent.setup()
    renderPage(HomePage)
    await user.click(await screen.findByRole('button', { name: 'Edit' }))
    await user.click(screen.getByRole('button', { name: 'Todos 2 columns' }))

    await waitFor(() =>
      expect(db.tables.home_layouts[0].widgets).toContainEqual({
        id: 'todos',
        columns: 2,
      }),
    )
  })

  it('reads a layout saved in an older format', async () => {
    db.tables.home_layouts = [
      {
        id: 1,
        user_id: 'u1',
        columns: 2,
        widgets: [[{ id: 'todos', span: 12 }]],
      },
    ]
    renderPage(HomePage)
    const [section] = await screen.findAllByRole('region')
    expect(section).toHaveClass('col-span-2')
  })

  it('has no widgets when signed out', () => {
    fake.signedIn = false
    renderPage(HomePage)
    expect(screen.queryByText('Quick add')).not.toBeInTheDocument()
  })

  it('removes a widget with the keyboard', async () => {
    const user = userEvent.setup()
    renderPage(HomePage)
    await user.click(await screen.findByRole('button', { name: 'Edit' }))
    screen.getByRole('button', { name: 'Remove Todos' }).focus()
    await user.keyboard('{Enter}')

    await waitFor(() =>
      expect(screen.queryByRole('region', { name: 'Todos' })).toBeNull(),
    )
  })

  it('keeps every change made in quick succession, in one row', async () => {
    const user = userEvent.setup()
    renderPage(HomePage)
    await user.click(await screen.findByRole('button', { name: 'Edit' }))
    for (const title of ['Todos', 'This month', 'Upcoming']) {
      fireEvent.click(screen.getByRole('button', { name: `Remove ${title}` }))
      await waitFor(() =>
        expect(
          screen.queryByRole('button', { name: `Remove ${title}` }),
        ).toBeNull(),
      )
    }

    await waitFor(() =>
      expect(db.tables.home_layouts).toMatchObject([
        { widgets: [{ id: 'quick-expense', columns: 2 }] },
      ]),
    )
    expect(db.tables.home_layouts).toHaveLength(1)
  })

  it('starts editing on a long press, but not in a text field', async () => {
    renderPage(HomePage)
    const hold = async (element: Element) => {
      fireEvent.pointerDown(element)
      await act(() => new Promise((resolve) => setTimeout(resolve, 600)))
      fireEvent.pointerUp(element)
    }

    await hold(await screen.findByLabelText('Amount', {}, { timeout: 15_000 }))
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()

    await hold(screen.getByRole('region', { name: 'Todos' }))
    expect(screen.getByRole('button', { name: 'Done' })).toBeInTheDocument()
  })

  it('saves a custom app color once, when the picker closes', async () => {
    const user = userEvent.setup()
    renderPage(HomePage)
    await user.click(await screen.findByRole('button', { name: 'Edit' }))
    const input = screen.getByLabelText('Todos custom color')

    fireEvent.input(input, { target: { value: '#111111' } })
    fireEvent.input(input, { target: { value: '#222222' } })
    await act(() => new Promise((resolve) => setTimeout(resolve, 100)))
    expect(db.tables.app_colors).toHaveLength(0)

    fireEvent(input, new Event('change', { bubbles: true }))
    await waitFor(() =>
      expect(db.tables.app_colors).toMatchObject([
        { colors: { todos: '#222222' } },
      ]),
    )
  })

  it('shows the last app colors before the saved ones load', async () => {
    db.tables.app_colors = [
      { id: 1, user_id: '1', colors: { todos: 'primary' } },
    ]
    const first = renderPage(HomePage)
    await waitFor(() => expect(document.cookie).toContain('primary'))
    first.unmount()

    db.failures.select = 'still loading'
    renderPage(HomePage)
    expect(document.querySelectorAll('.tint-primary\\/20')).toHaveLength(1)
  })

  it('shows the last grid during the sign-in check', () => {
    writeHomeCookie('home-layout', [
      { id: 'todos', columns: 1, height: 210 },
      { id: 'ghost', columns: 1, height: 99 },
      { id: 'upcoming', columns: 2, height: 'tall' },
    ])
    fake.isPending = true
    renderPage(HomePage)

    const tiles = screen
      .getByRole('status', { name: 'Loading widgets' })
      .querySelectorAll<HTMLElement>('[style]')
    expect(tiles).toHaveLength(2)
    expect(tiles[0].style.getPropertyValue('--tile-height')).toBe('210px')
    expect(tiles[1]).toHaveClass('col-span-2')
  })

  it('remembers the grid once its widgets have loaded', async () => {
    db.tables.home_layouts = [
      { id: 1, user_id: '1', widgets: [{ id: 'todos', columns: 2 }] },
    ]
    const first = renderPage(HomePage)
    await screen.findByText('Nothing to do.')
    first.unmount()
    renderPage(HomePage)
    await screen.findByText('Nothing to do.')

    await waitFor(() =>
      expect(decodeURIComponent(document.cookie)).toContain(
        '"id":"todos","columns":2',
      ),
    )
  })

  it('starts with a color per app, and keeps an app made plain', async () => {
    const card = (description: string) =>
      screen.getByText(description).parentElement?.parentElement?.innerHTML
    const user = userEvent.setup()
    renderPage(HomePage)
    expect(card('Track your monthly spending')).toContain('emerald')
    expect(card('Learn new words every day')).toContain('violet')
    expect(card('Keep track of important dates')).toContain('amber')
    expect(card('Manage your tasks')).toContain('sky')

    await user.click(await screen.findByRole('button', { name: 'Edit' }))
    await user.click(screen.getByLabelText('Todos plain'))
    await waitFor(() =>
      expect(db.tables.app_colors).toMatchObject([
        { colors: { todos: 'plain' } },
      ]),
    )
    expect(card('Manage your tasks')).not.toContain('sky')
  })
})
