import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ComponentType, ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route as TrackerRoute } from '../../../routes/expenses-tracker/index'
import { Route } from '../../../routes/expenses-tracker/pockets'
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
const Tracker = TrackerRoute.options.component as ComponentType
const PocketsPage = Route.options.component as ComponentType

const pocket = (id: number, name: string, monthly_limit: number | null) => ({
  id,
  name,
  icon: 'utensils',
  logo_url: null,
  monthly_limit,
  balance: null,
  balance_set_at: null,
  user_id: '1',
  created_at: '',
})
const expense = (id: number, amount: number, extra = {}) => ({
  id,
  amount,
  description: `Expense ${id}`,
  user_id: '1',
  type: 'expense',
  category: 'Food',
  date: dateToString(new Date()),
  created_at: '',
  ...extra,
})

beforeEach(() => {
  stubBrowserApis()
  localStorage.clear()
  db.reset()
  db.tables.pockets = [
    pocket(1, 'Eating out', 4000),
    pocket(2, 'Shopping', 3000),
    pocket(3, 'Home', null),
  ]
  db.tables.expenses = [
    expense(11, 2580, { pocket_id: 1 }),
    expense(12, 3420, { pocket_id: 2 }),
    expense(13, 9999),
  ]
})

describe('Pockets on the tracker', () => {
  it('saves an expense in the chosen pocket, even past its limit', async () => {
    const user = userEvent.setup()
    renderPage(Tracker)
    await user.click(await screen.findByRole('button', { name: 'Pocket' }))
    await user.click(
      screen.getByRole('button', { name: /^Shopping.*420 over/ }),
    )
    expect(screen.getByText(/^Shopping is/)).toHaveTextContent(
      'Shopping is ฿420 over this month',
    )
    await user.type(screen.getByLabelText('Amount'), '80')
    await user.click(screen.getByLabelText('Add expense'))

    await waitFor(() => expect(db.tables.expenses).toHaveLength(4))
    expect(db.tables.expenses[3]).toMatchObject({ amount: 80, pocket_id: 2 })
    // Ready for the next one, in no pocket.
    expect(
      await screen.findByRole('button', { name: 'Pocket' }),
    ).toBeInTheDocument()
  })

  it('never takes income from a pocket', async () => {
    const user = userEvent.setup()
    renderPage(Tracker)
    await user.click(await screen.findByRole('button', { name: 'Pocket' }))
    await user.click(screen.getByRole('button', { name: /^Home/ }))
    await user.type(screen.getByLabelText('Amount'), '80')
    await user.click(screen.getByLabelText('Add income'))

    await waitFor(() => expect(db.tables.expenses).toHaveLength(4))
    expect(db.tables.expenses[3]).toMatchObject({ pocket_id: null })
  })

  it('makes a pocket from the form, keeps the form and chooses it', async () => {
    const user = userEvent.setup()
    renderPage(Tracker)
    await user.type(screen.getByLabelText('Amount'), '80')
    await user.click(await screen.findByRole('button', { name: 'Pocket' }))
    await user.click(screen.getByRole('button', { name: 'New pocket' }))

    const dialog = within(screen.getByRole('dialog', { name: 'New pocket' }))
    const add = dialog.getByRole('button', { name: 'Add pocket' })
    await user.type(dialog.getByLabelText('Name'), 'shopping')
    await user.type(dialog.getByLabelText('Monthly limit'), '2000')
    expect(add).toBeDisabled()
    await user.clear(dialog.getByLabelText('Name'))
    await user.type(dialog.getByLabelText('Name'), 'Trips')
    await user.click(dialog.getByRole('button', { name: 'plane' }))
    await user.click(add)

    expect(
      await screen.findByText(/^Trips has/, { selector: 'p' }),
    ).toHaveTextContent('Trips has ฿2,000 left this month')
    expect(screen.getByLabelText('Amount')).toHaveValue(80)
    expect(db.tables.pockets[3]).toMatchObject({
      name: 'Trips',
      icon: 'plane',
      monthly_limit: 2000,
    })
  })

  it('moves a saved expense to another pocket', async () => {
    db.tables.expenses = [expense(11, 50, { pocket_id: 1 })]
    const user = userEvent.setup()
    renderPage(Tracker)
    await user.click(await screen.findByRole('button', { name: /^Edit/ }))
    await screen.findByRole('button', { name: 'Save' })
    await user.click(
      await screen.findByRole('button', {
        name: 'Eating out',
        expanded: false,
      }),
    )
    await user.click(screen.getByRole('button', { name: /^Home/ }))
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(db.tables.expenses[0]).toMatchObject({ pocket_id: 3 }),
    )
  })

  it('hides pockets and still saves when they are not set up', async () => {
    db.failures['select pockets'] = 'missing'
    db.errorCode = 'PGRST205'
    const user = userEvent.setup()
    renderPage(Tracker)
    await screen.findByText('3 transactions')
    expect(screen.queryByRole('button', { name: 'Pocket' })).toBeNull()
    await user.type(screen.getByLabelText('Amount'), '80')
    await user.click(screen.getByLabelText('Add expense'))
    await waitFor(() => expect(db.tables.expenses).toHaveLength(4))
    expect(db.tables.expenses[3]).not.toHaveProperty('pocket_id')
  })
})

describe('Pockets page', () => {
  it('shows what is left and changes a limit', async () => {
    const user = userEvent.setup()
    renderPage(PocketsPage)
    expect(await screen.findByText('฿420 over')).toBeInTheDocument()
    expect(screen.getByText('฿2,580 of ฿4,000')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Eating out/ }))
    await screen.findByLabelText('Pocket name')
    const limits = screen.getAllByLabelText('Monthly limit')
    // The first is in the closed dialog for a new pocket.
    await user.clear(limits[1])
    await user.type(limits[1], '5000')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(await screen.findByText('฿2,420 left')).toBeInTheDocument()
  })

  it('takes a limit off when its box is emptied', async () => {
    const user = userEvent.setup()
    renderPage(PocketsPage)
    await user.click(await screen.findByRole('button', { name: /Eating out/ }))
    await screen.findByLabelText('Pocket name')
    await user.clear(screen.getAllByLabelText('Monthly limit')[1])
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(db.tables.pockets[0]).toMatchObject({ monthly_limit: null }),
    )
  })

  it('deletes only after confirmation, saying that expenses stay', async () => {
    const user = userEvent.setup()
    renderPage(PocketsPage)
    await user.click(await screen.findByRole('button', { name: /Shopping/ }))
    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    expect(db.tables.pockets).toHaveLength(3)
    const dialog = screen.getByText(/Its expenses stay/).closest('dialog')!
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))
    await waitFor(() => expect(db.tables.pockets).toHaveLength(2))
  })

  it('reports expenses that did not load instead of unused pockets', async () => {
    db.failures['select expenses'] = 'down'
    renderPage(PocketsPage)
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't load your pockets",
    )
    expect(screen.queryByText('Eating out')).toBeNull()
  })

  it('saves the money in a pocket only when it was changed', async () => {
    Object.assign(db.tables.pockets[0], {
      balance: 5000,
      balance_set_at: '2026-12-01T00:00:00Z',
    })
    db.tables.expenses[0].created_at = '2026-12-02T00:00:00Z'
    const user = userEvent.setup()
    renderPage(PocketsPage)
    expect(
      await screen.findByRole('button', { name: /Eating out.*฿2,420/ }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Eating out/ }))
    await user.type(await screen.findByLabelText('Pocket name'), '!')
    expect(screen.getAllByLabelText('Money in this pocket')[1]).toHaveValue(
      2420,
    )
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(db.tables.pockets[0]).toMatchObject({
        name: 'Eating out!',
        balance: 5000,
      }),
    )

    await user.click(await screen.findByRole('button', { name: /Eating out!/ }))
    await screen.findByLabelText('Pocket name')
    const money = screen.getAllByLabelText('Money in this pocket')[1]
    await user.clear(money)
    await user.type(money, '0')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(db.tables.pockets[0]).toMatchObject({ balance: 0 }),
    )
  })

  it('takes a picture link as the icon, and says when it has none', async () => {
    const user = userEvent.setup()
    renderPage(PocketsPage)
    await user.click(await screen.findByRole('button', { name: /Home/ }))
    await screen.findByLabelText('Pocket name')
    await user.click(
      screen.getAllByRole('button', { name: 'Image link' }).at(-1)!,
    )
    const link = screen.getByRole('textbox', { name: 'Image link' })
    const save = screen.getByRole('button', { name: 'Save' })

    await user.type(link, 'javascript:alert(1)')
    expect(save).toBeDisabled()
    await user.clear(link)
    await user.type(link, 'https://example.com/cat.png')
    fireEvent.error(screen.getByAltText('Preview'))
    expect(screen.getByRole('status')).toHaveTextContent('No picture loads')
    await user.click(save)
    await waitFor(() =>
      expect(db.tables.pockets[2]).toMatchObject({
        icon: 'utensils',
        logo_url: 'https://example.com/cat.png',
      }),
    )
  })
})

describe('Transfers', () => {
  const SET = '2026-12-01T00:00:00Z'
  beforeEach(() => {
    Object.assign(db.tables.pockets[0], { balance: 1000, balance_set_at: SET })
    Object.assign(db.tables.pockets[1], { balance: 200, balance_set_at: SET })
    db.defaults.pocket_transfers = { created_at: '2027-01-02T00:00:00Z' }
  })

  it('moves money without adding an expense, and can be taken back', async () => {
    const user = userEvent.setup()
    renderPage(PocketsPage)
    await user.click(await screen.findByRole('button', { name: 'Transfer' }))
    const dialog = within(
      screen.getByRole('dialog', { name: 'Transfer money' }),
    )
    // Home has no amount set, so it cannot take part.
    expect(dialog.queryByRole('option', { name: /Home/ })).toBeNull()
    await user.type(dialog.getByLabelText('Amount'), '300')
    expect(dialog.getByLabelText('After the transfer')).toHaveTextContent(
      'Eating out฿1,000 → ฿700Shopping฿200 → ฿500',
    )
    await user.click(dialog.getByRole('button', { name: 'Transfer' }))

    expect(await screen.findByText('฿700')).toBeInTheDocument()
    expect(screen.getByText('฿500')).toBeInTheDocument()
    // The total stays the same.
    expect(screen.getByText('Total money').parentElement).toHaveTextContent(
      'Total money฿1,200Without 1 pocket whose money is not set',
    )
    expect(db.tables.expenses).toHaveLength(3)
    expect(db.tables.pocket_transfers[0]).toMatchObject({
      from_pocket: 1,
      to_pocket: 2,
      amount: 300,
    })

    await user.click(
      screen.getByRole('button', {
        name: 'Delete transfer: ฿300 from Eating out to Shopping',
      }),
    )
    const confirm = screen.getByText(/The money goes back/).closest('dialog')!
    await user.click(within(confirm).getByRole('button', { name: 'Delete' }))
    expect(await screen.findByText('฿1,000')).toBeInTheDocument()
  })

  it('swaps the pockets when the other one is chosen', async () => {
    const user = userEvent.setup()
    renderPage(PocketsPage)
    await user.click(await screen.findByRole('button', { name: 'Transfer' }))
    await user.selectOptions(screen.getByLabelText('From'), '2')
    expect(screen.getByLabelText('To')).toHaveValue('1')
  })

  it('asks for the money of two pockets first', async () => {
    Object.assign(db.tables.pockets[1], { balance: null })
    const user = userEvent.setup()
    renderPage(PocketsPage)
    await user.click(await screen.findByRole('button', { name: 'Transfer' }))
    expect(screen.getByText(/at least two pockets first/)).toBeInTheDocument()
  })

  it('leaves the totals on the tracker alone', async () => {
    db.tables.pocket_transfers = [
      {
        id: 1,
        from_pocket: 1,
        to_pocket: 2,
        amount: 300,
        created_at: '2027-01-02T00:00:00Z',
      },
    ]
    renderPage(Tracker)
    expect(await screen.findByText('฿700')).toBeInTheDocument()
    expect(screen.getByText('3 transactions')).toBeInTheDocument()
  })

  it('is hidden when transfers are not set up', async () => {
    db.failures['select pocket_transfers'] = 'missing'
    db.errorCode = 'PGRST205'
    renderPage(PocketsPage)
    expect(await screen.findByText('฿1,000')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Transfer' })).toBeNull()
  })
})
