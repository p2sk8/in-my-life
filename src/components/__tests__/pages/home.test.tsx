import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ComponentType, ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route } from '../../../routes/index'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown; signedIn: boolean } => ({
  client: null,
  signedIn: true,
}))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('../../auth-provider', () => ({
  useAuth: () => ({ isAuthenticated: fake.signedIn, isPending: false }),
}))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof Router>()),
  Link: ({ children }: { children: ReactNode }) => <a href="/">{children}</a>,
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
})
