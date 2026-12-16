import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Header } from '../../expenses/month-summary'

function createDate(year: number, month: number) {
  return new Date(year, month, 1)
}

describe('Header (MonthSummary)', () => {
  const defaultProps = {
    currentMonth: createDate(2026, 6),
    monthlyTotal: 5000,
    totalIncome: 8000,
    totalExpense: 3000,
    onPrevMonth: vi.fn(),
    onNextMonth: vi.fn(),
    onOpenSummary: vi.fn(),
  }

  it('renders the month and year', () => {
    render(<Header {...defaultProps} />)
    expect(screen.getByText('July 2026')).toBeInTheDocument()
  })

  it('renders total income and expense', () => {
    render(<Header {...defaultProps} />)
    expect(screen.getByText('฿8,000')).toBeInTheDocument()
    expect(screen.getByText('฿3,000')).toBeInTheDocument()
  })

  it('renders monthly total', () => {
    render(<Header {...defaultProps} />)
    expect(screen.getByText('฿5,000')).toBeInTheDocument()
  })

  it('calls onPrevMonth when previous button is clicked', async () => {
    const onPrevMonth = vi.fn()
    const user = userEvent.setup()
    render(<Header {...defaultProps} onPrevMonth={onPrevMonth} />)

    await user.click(screen.getByLabelText('Previous month'))
    expect(onPrevMonth).toHaveBeenCalledTimes(1)
  })

  it('calls onNextMonth when next button is clicked', async () => {
    const onNextMonth = vi.fn()
    const user = userEvent.setup()
    render(<Header {...defaultProps} onNextMonth={onNextMonth} />)

    await user.click(screen.getByLabelText('Next month'))
    expect(onNextMonth).toHaveBeenCalledTimes(1)
  })

  it('calls onOpenSummary when summary button is clicked', async () => {
    const onOpenSummary = vi.fn()
    const user = userEvent.setup()
    render(<Header {...defaultProps} onOpenSummary={onOpenSummary} />)

    await user.click(screen.getByRole('button', { name: 'Summary' }))
    expect(onOpenSummary).toHaveBeenCalledTimes(1)
  })
})
