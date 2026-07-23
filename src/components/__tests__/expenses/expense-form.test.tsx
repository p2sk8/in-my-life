import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { QuickTransaction } from '../../expenses/expense-form'

describe('QuickTransaction', () => {
  it('renders amount input', () => {
    render(<QuickTransaction onAdd={vi.fn()} isPending={false} errorMessage={null} />)
    const input = screen.getByPlaceholderText('0')
    expect(input).toBeInTheDocument()
  })

  it('renders add income and expense buttons', () => {
    render(<QuickTransaction onAdd={vi.fn()} isPending={false} errorMessage={null} />)
    expect(screen.getByLabelText('Add income')).toBeInTheDocument()
    expect(screen.getByLabelText('Add expense')).toBeInTheDocument()
  })

  it('calls onAdd with expense type when minus button clicked', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<QuickTransaction onAdd={onAdd} isPending={false} errorMessage={null} />)

    await user.type(screen.getByPlaceholderText('0'), '50')
    await user.click(screen.getByLabelText('Add expense'))

    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 50, type: 'expense' }),
    )
  })

  it('calls onAdd with income type when plus button clicked', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<QuickTransaction onAdd={onAdd} isPending={false} errorMessage={null} />)

    await user.type(screen.getByPlaceholderText('0'), '1000')
    await user.click(screen.getByLabelText('Add income'))

    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 1000, type: 'income' }),
    )
  })

  it('does not call onAdd for zero amount', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<QuickTransaction onAdd={onAdd} isPending={false} errorMessage={null} />)

    await user.click(screen.getByLabelText('Add expense'))
    expect(onAdd).not.toHaveBeenCalled()
  })

  it('shows error message when provided', () => {
    render(
      <QuickTransaction
        onAdd={vi.fn()}
        isPending={false}
        errorMessage="Something went wrong"
      />,
    )
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })
})
