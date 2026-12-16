import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { QuickTransaction } from '../../expenses/expense-form'
import { dateToString } from '../../expenses/types'

vi.mock('@tanstack/react-router', () => ({
  useNavigate: () => vi.fn(),
}))

describe('QuickTransaction', () => {
  function renderForm(props = {}) {
    return render(
      <QuickTransaction
        onAdd={vi.fn()}
        brands={[]}
        sources={[]}
        isPending={false}
        errorMessage={null}
        {...props}
      />,
    )
  }

  it('renders amount input', () => {
    renderForm()
    const input = screen.getByPlaceholderText('0')
    expect(input).toBeInTheDocument()
  })

  it('renders add income and expense buttons', () => {
    renderForm()
    expect(screen.getByLabelText('Add income')).toBeInTheDocument()
    expect(screen.getByLabelText('Add expense')).toBeInTheDocument()
  })

  it('calls onAdd with expense type when minus button clicked', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    renderForm({ onAdd })

    await user.type(screen.getByPlaceholderText('0'), '50')
    await user.click(screen.getByLabelText('Add expense'))

    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 50, type: 'expense' }),
    )
  })

  it('calls onAdd with income type when plus button clicked', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    renderForm({ onAdd })

    await user.type(screen.getByPlaceholderText('0'), '1000')
    await user.click(screen.getByLabelText('Add income'))

    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 1000, type: 'income' }),
    )
  })

  it('does not call onAdd for zero amount', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    renderForm({ onAdd })

    await user.click(screen.getByLabelText('Add expense'))
    expect(onAdd).not.toHaveBeenCalled()
  })

  it('shows error message when provided', () => {
    renderForm({ errorMessage: 'Something went wrong' })
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })

  it('fills in defaults and resets after adding', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    renderForm({ onAdd })

    await user.type(screen.getByPlaceholderText('0'), '12.5')
    await user.click(screen.getByLabelText('Add expense'))

    expect(onAdd).toHaveBeenCalledWith({
      amount: 12.5,
      type: 'expense',
      description: 'Expense',
      category: 'Other',
      brand_id: null,
      source: null,
      date: dateToString(new Date()),
    })
    expect(screen.getByPlaceholderText('0')).toHaveValue(null)
  })

  it('blocks both buttons while saving', () => {
    renderForm({ isPending: true })
    expect(screen.getByLabelText('Add income')).toBeDisabled()
    expect(screen.getByLabelText('Add expense')).toBeDisabled()
  })
})
