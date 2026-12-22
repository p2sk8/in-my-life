import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TransactionCard } from '../../expenses/expense-item'
import type { Expense } from '../../expenses/types'

vi.mock('@tanstack/react-router', () => ({
  useNavigate: () => vi.fn(),
}))

const expense: Expense = {
  id: 1,
  user_id: '1',
  type: 'expense',
  amount: 750,
  description: 'Dinner',
  category: 'Food',
  tag_ids: [],
  date: '2026-07-15',
  created_at: '',
}

const income: Expense = {
  ...expense,
  type: 'income',
  amount: 5000,
  description: 'Salary',
  category: 'Salary',
}

function renderCard(overrides = {}) {
  const defaults = {
    expense,
    tags: [],
    isEditing: false,
    isSaving: false,
    onStartEdit: vi.fn(),
    onSave: vi.fn(),
    onCancelEdit: vi.fn(),
    onDelete: vi.fn(),
  }
  return render(<TransactionCard {...defaults} {...overrides} />)
}

describe('TransactionCard', () => {
  it('renders expense description and category', () => {
    renderCard()
    expect(screen.getByText('Dinner')).toBeInTheDocument()
    expect(screen.getByText(/Food/)).toBeInTheDocument()
  })

  it('renders formatted amount', () => {
    renderCard()
    expect(screen.getByText(/฿750/)).toBeInTheDocument()
  })

  it('lists the tags on the expense', () => {
    const tag = {
      id: 7,
      user_id: null,
      name: 'Cash',
      icon: 'banknote',
      logo_url: null,
      created_at: '',
    }
    renderCard({ expense: { ...expense, tag_ids: [7] }, tags: [tag] })
    expect(screen.getByText('Cash')).toBeInTheDocument()
  })

  it('shows minus sign for expenses', () => {
    renderCard()
    expect(screen.getByText('-฿750')).toBeInTheDocument()
  })

  it('shows plus sign for income', () => {
    renderCard({ expense: income })
    expect(screen.getByText('+฿5,000')).toBeInTheDocument()
  })

  it('offers Delete only while editing', () => {
    renderCard()
    expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull()
  })

  it('calls onStartEdit when the row is tapped', async () => {
    const onStartEdit = vi.fn()
    const user = userEvent.setup()
    renderCard({ onStartEdit })

    await user.click(screen.getByRole('button', { name: /Edit.*Dinner/ }))
    expect(onStartEdit).toHaveBeenCalledTimes(1)
  })

  it('calls onDelete when delete is clicked', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()
    renderCard({ isEditing: true, onDelete })

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it('renders edit form when isEditing is true', () => {
    renderCard({ isEditing: true })
    expect(screen.getByDisplayValue('750')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Dinner')).toBeInTheDocument()
  })

  it('saves edited values', async () => {
    const onSave = vi.fn()
    const user = userEvent.setup()
    renderCard({ isEditing: true, onSave })

    await user.clear(screen.getByDisplayValue('750'))
    await user.type(screen.getByRole('spinbutton'), '800')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: 800,
        description: 'Dinner',
        date: '2026-07-15',
      }),
    )
  })

  it('does not save an empty description', async () => {
    const onSave = vi.fn()
    const user = userEvent.setup()
    renderCard({ isEditing: true, onSave })

    await user.clear(screen.getByDisplayValue('Dinner'))
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onSave).not.toHaveBeenCalled()
  })
})
