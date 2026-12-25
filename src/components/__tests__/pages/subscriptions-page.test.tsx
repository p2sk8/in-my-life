import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ComponentType } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route } from '../../../routes/expenses-tracker/subscriptions'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown } => ({ client: null }))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('#/lib/auth', () => ({ requireAuth: vi.fn() }))
vi.mock('#/lib/today-in-bangkok', () => ({
  todayInBangkok: () => '2026-04-10',
}))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof Router>()),
  useNavigate: () => vi.fn(),
}))

const db = createFakeSupabase()
fake.client = db
const SubscriptionsPage = Route.options.component as ComponentType

const row = (id: number, name: string, extra = {}) => ({
  id,
  name,
  amount: 300,
  user_id: '1',
  category: 'Entertainment',
  tag_ids: [],
  frequency: 'monthly',
  first_date: '2026-01-15',
  pay_day: 15,
  end_date: null,
  paused: false,
  next_date: '2026-04-15',
  created_at: '',
  ...extra,
})

const setDate = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

describe('Subscriptions page', () => {
  beforeEach(() => {
    stubBrowserApis()
    localStorage.clear()
    db.reset()
    // What the database works out by itself.
    db.defaults.subscriptions = { paused: false, next_date: '2026-04-15' }
    db.tables.subscriptions = [
      row(1, 'Films'),
      row(2, 'Cloud', {
        frequency: 'yearly',
        amount: 1200,
        next_date: '2027-01-15',
      }),
      row(3, 'Gym', { paused: true }),
    ]
  })

  it('shows the next dates and the total per month', async () => {
    renderPage(SubscriptionsPage)
    expect(await screen.findByText('Next Apr 15, 2026')).toBeInTheDocument()
    expect(screen.getByText('Next Jan 15, 2027')).toBeInTheDocument()
    expect(screen.getByText('Paused')).toBeInTheDocument()
    // 300 and a twelfth of 1,200.
    expect(screen.getByText('฿400')).toBeInTheDocument()
  })

  it('adds one that starts today, without asking about the past', async () => {
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: 'Add' }))
    await user.type(screen.getByLabelText('Name'), 'Music')
    await user.type(screen.getByLabelText('Amount (฿)'), '129.50')
    expect(screen.queryByRole('radio')).toBeNull()
    expect(screen.getByText(/Next payment: today/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(
      await screen.findByRole('button', { name: /Edit.*Music/ }),
    ).toBeInTheDocument()
    expect(db.tables.subscriptions[3]).toMatchObject({
      name: 'Music',
      amount: 129.5,
      frequency: 'monthly',
      first_date: '2026-04-10',
      pay_day: 10,
      end_date: null,
      add_past: false,
    })
  })

  it('asks about past dates, and starts from the next one by default', async () => {
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: 'Add' }))
    await user.type(screen.getByLabelText('Name'), 'Music')
    await user.type(screen.getByLabelText('Amount (฿)'), '129')
    setDate('First payment date', '2026-01-15')

    expect(
      screen.getByText('3 payment dates have already passed.'),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('radio', { name: 'Start from the next date' }),
    ).toBeChecked()
    expect(screen.getByText(/Next payment: Apr 15, 2026/)).toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: /Also add the 3 past/ }))
    await user.keyboard('{Enter}')
    await waitFor(() => expect(db.tables.subscriptions).toHaveLength(4))
    expect(db.tables.subscriptions[3].add_past).toBe(true)
  })

  it('offers day 31 for a start on 28 February', async () => {
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: 'Add' }))
    expect(screen.queryByLabelText(/Day of the month/)).toBeNull()
    setDate('First payment date', '2026-02-28')
    await user.selectOptions(screen.getByLabelText(/Day of the month/), '31')
    expect(
      screen.getByText(/Monthly on day 31.*Apr 30, 2026/),
    ).toBeInTheDocument()
  })

  it('refuses an end before the start', async () => {
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: 'Add' }))
    await user.type(screen.getByLabelText('Name'), 'Music')
    await user.type(screen.getByLabelText('Amount (฿)'), '129')
    setDate('End date (optional)', '2026-04-01')
    expect(screen.getByRole('alert')).toHaveTextContent('before the first')
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  it('edits without sending what only a new one has', async () => {
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: /Edit.*Films/ }))
    const amount = await screen.findByLabelText('Amount (฿)')
    await user.clear(amount)
    await user.type(amount, '350')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(await screen.findByText('฿350')).toBeInTheDocument()
    expect(db.tables.subscriptions[0]).not.toHaveProperty('add_past')
  })

  it('pauses and resumes', async () => {
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: 'Pause Films' }))
    expect(
      await screen.findByRole('button', { name: 'Resume Films' }),
    ).toBeInTheDocument()
    expect(screen.getByText('฿100')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Resume Films' }))
    expect(await screen.findByText('฿400')).toBeInTheDocument()
  })

  it('deletes only after confirmation, and no expenses', async () => {
    db.tables.expenses = [row(9, 'Added')]
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: /Edit.*Films/ }))
    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    expect(db.tables.subscriptions).toHaveLength(3)
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Delete',
      }),
    )
    await waitFor(() => expect(db.tables.subscriptions).toHaveLength(2))
    expect(db.tables.expenses).toHaveLength(1)
  })

  it('says so when the database is not set up yet', async () => {
    db.failures.select = 'Could not find the table'
    db.errorCode = 'PGRST205'
    renderPage(SubscriptionsPage)
    expect(await screen.findByText(/not set up/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add' })).toBeNull()
  })

  it('reports a failed load and a failed save', async () => {
    db.failures.select = 'down'
    const view = renderPage(SubscriptionsPage)
    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't load")
    view.unmount()

    delete db.failures.select
    db.failures.update = 'nope'
    const user = userEvent.setup()
    renderPage(SubscriptionsPage)
    await user.click(await screen.findByRole('button', { name: 'Pause Films' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('nope')
  })
})
