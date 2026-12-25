import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ComponentType, ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route } from '../../../routes/expenses-tracker/index'
import { dateToString } from '../../expenses/types'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown } => ({ client: null }))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('#/lib/auth', () => ({ requireAuth: vi.fn() }))
// Charts need real layout, which jsdom does not provide.
vi.mock('#/components/expenses/summary-dashboard', () => ({
  SummaryDashboard: () => null,
}))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof Router>()),
  useNavigate: () => vi.fn(),
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}))

const db = createFakeSupabase()
fake.client = db
const ExpensesPage = Route.options.component as ComponentType

const today = new Date()
const thisMonth = dateToString(
  new Date(today.getFullYear(), today.getMonth(), 1),
)
const lastMonth = dateToString(
  new Date(today.getFullYear(), today.getMonth() - 1, 1),
)

const row = (id: number, description: string, amount: number, extra = {}) => ({
  id,
  description,
  amount,
  user_id: '1',
  type: 'expense',
  category: 'Food',
  date: thisMonth,
  created_at: String(id),
  ...extra,
})

const listed = () =>
  screen.getAllByText(/^(Lunch|Taxi|Paycheck)$/).map((el) => el.textContent)

describe('Expenses page', () => {
  beforeEach(() => {
    stubBrowserApis()
    localStorage.clear()
    db.reset()
    db.tables.expenses = [
      row(1, 'Lunch', 120),
      row(2, 'Taxi', 300, { category: 'Transport' }),
      row(3, 'Paycheck', 9000, { type: 'income', category: 'Salary' }),
      row(4, 'Old rent', 5000, { date: lastMonth }),
    ]
  })

  it('shows only the current month, newest first', async () => {
    renderPage(ExpensesPage)
    expect(await screen.findByText('3 transactions')).toBeInTheDocument()
    expect(listed()).toEqual(['Paycheck', 'Taxi', 'Lunch'])
    expect(screen.queryByText('Old rent')).not.toBeInTheDocument()
  })

  it('marks only what a subscription added', async () => {
    db.tables.expenses[0].from_subscription = true
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    const marks = screen.getAllByRole('img', {
      name: 'Added by a subscription',
    })
    expect(marks).toHaveLength(1)
    expect(marks[0].closest('button')).toHaveTextContent('Lunch')
    expect(screen.getByRole('link', { name: 'Subscriptions' })).toHaveAttribute(
      'href',
      '/expenses-tracker/subscriptions',
    )
  })

  it('switches month', async () => {
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    await user.click(screen.getByLabelText('Previous month'))

    expect(await screen.findByText('Old rent')).toBeInTheDocument()
    expect(screen.getByText('1 transaction')).toBeInTheDocument()
  })

  it('sorts by lowest amount', async () => {
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    await user.click(screen.getByRole('button', { name: 'Newest' }))
    await user.click(screen.getByRole('button', { name: 'Lowest' }))

    await waitFor(() => expect(listed()).toEqual(['Lunch', 'Taxi', 'Paycheck']))
  })

  it('searches descriptions ignoring case', async () => {
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    await user.type(
      screen.getByPlaceholderText('Search transactions...'),
      'TAX',
    )

    expect(screen.getByText('1 transaction')).toBeInTheDocument()
  })

  it('filters by category', async () => {
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    await user.click(
      within(screen.getByRole('list')).getByRole('button', {
        name: 'Transport',
      }),
    )

    expect(screen.getByText('1 transaction')).toBeInTheDocument()
  })

  it('adds an expense', async () => {
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    await user.type(screen.getByPlaceholderText('0'), '45')
    await user.click(screen.getByLabelText('Add expense'))

    expect(await screen.findByText('4 transactions')).toBeInTheDocument()
  })

  it('saves the chosen tags with a new expense', async () => {
    db.tables.tags = [
      { id: 7, user_id: null, name: 'Cash', icon: 'banknote', logo_url: null },
      { id: 8, user_id: '1', name: 'Work', icon: 'tag', logo_url: null },
    ]
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    await user.type(screen.getByPlaceholderText('0'), '45')
    await user.click(screen.getByRole('button', { name: 'Tags' }))
    await user.click(await screen.findByRole('button', { name: 'Cash' }))
    await user.click(screen.getByRole('button', { name: 'Work' }))
    await user.click(screen.getByLabelText('Add expense'))

    expect(await screen.findByText('4 transactions')).toBeInTheDocument()
    expect(db.tables.expense_tags.map((link) => link.tag_id)).toEqual([7, 8])
  })

  it('deletes only after confirmation', async () => {
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')

    await user.click(screen.getAllByRole('button', { name: /^Edit/ })[0])
    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    expect(db.tables.expenses).toHaveLength(4)
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Delete',
      }),
    )

    expect(await screen.findByText('2 transactions')).toBeInTheDocument()
  })

  it('loads every page when the server caps the rows', async () => {
    db.maxRows = 2
    renderPage(ExpensesPage)
    expect(await screen.findByText('3 transactions')).toBeInTheDocument()
  })

  it('reports a failed load instead of an empty month', async () => {
    db.failures.select = 'down'
    renderPage(ExpensesPage)
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't load your transactions",
    )
    expect(screen.queryByText('No transactions this month')).toBeNull()
  })

  it('reports a failed edit and keeps the form open', async () => {
    db.failures.update = 'nope'
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await user.click(
      (await screen.findAllByRole('button', { name: /^Edit/ }))[0],
    )
    await user.click(await screen.findByRole('button', { name: 'Save' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('nope')
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('keeps the form when adding fails', async () => {
    db.failures.insert = 'nope'
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await user.type(screen.getByPlaceholderText('0'), '45')
    await user.click(screen.getByLabelText('Add expense'))

    expect(await screen.findByRole('alert')).toHaveTextContent('nope')
    expect(screen.getByPlaceholderText('0')).toHaveValue(45)
  })

  it('opens the date picker on the month of the transaction', async () => {
    const user = userEvent.setup()
    renderPage(ExpensesPage)
    await screen.findByText('3 transactions')
    await user.click(screen.getByLabelText('Previous month'))
    await screen.findByText('Old rent')
    await waitFor(() =>
      expect(screen.getAllByRole('button', { name: /^Edit/ })).toHaveLength(1),
    )
    await user.click(screen.getByRole('button', { name: /^Edit/ }))
    const date = new Date(today.getFullYear(), today.getMonth() - 1, 1)
    await user.click(
      await screen.findByRole('button', {
        name: date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
      }),
    )

    expect(await screen.findByRole('grid')).toHaveAccessibleName(
      date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    )
  })
})
