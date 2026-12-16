import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ComponentType } from 'react'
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

    await user.click(screen.getAllByLabelText('Delete')[0])
    expect(db.tables.expenses).toHaveLength(4)
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Delete',
      }),
    )

    expect(await screen.findByText('2 transactions')).toBeInTheDocument()
  })
})
