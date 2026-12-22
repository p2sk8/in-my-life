import { describe, it, expect } from 'vitest'
import {
  computeCategoryBreakdown,
  dateToString,
  parseLocalDate,
  formatAmount,
  formatCurrency,
  formatDate,
  getMonthYear,
} from '../../expenses/types'
import type { Expense } from '../../expenses/types'

const mockExpenses: Expense[] = [
  {
    id: 1,
    user_id: '1',
    type: 'expense',
    amount: 500,
    description: 'Food',
    category: 'Food',
    date: '2026-07-15',
    tag_ids: [],
    created_at: '',
  },
  {
    id: 2,
    user_id: '1',
    type: 'expense',
    amount: 300,
    description: 'Transport',
    category: 'Transport',
    date: '2026-07-16',
    tag_ids: [],
    created_at: '',
  },
  {
    id: 3,
    user_id: '1',
    type: 'income',
    amount: 5000,
    description: 'Salary',
    category: 'Salary',
    date: '2026-07-01',
    tag_ids: [],
    created_at: '',
  },
  {
    id: 4,
    user_id: '1',
    type: 'expense',
    amount: 200,
    description: 'Food',
    category: 'Food',
    date: '2026-07-20',
    tag_ids: [],
    created_at: '',
  },
]

describe('formatCurrency', () => {
  it('formats integer with baht symbol and no decimals', () => {
    expect(formatCurrency(500)).toBe('\u0e3f500')
  })

  it('handles zero', () => {
    expect(formatCurrency(0)).toBe('\u0e3f0')
  })

  it('handles large numbers', () => {
    expect(formatCurrency(123456)).toBe('\u0e3f123,456')
  })

  it('puts the minus before the symbol', () => {
    expect(formatCurrency(-1500)).toBe('-\u0e3f1,500')
    expect(formatCurrency(-0.2)).toBe('\u0e3f0')
  })
})

describe('formatAmount', () => {
  it('shows satang only when there are some', () => {
    expect(formatAmount(45.5)).toBe('\u0e3f45.50')
    expect(formatAmount(1200)).toBe('\u0e3f1,200')
  })
})

describe('formatDate', () => {
  it('formats a date string correctly', () => {
    expect(formatDate('2026-07-15')).toBe('Jul 15')
  })

  it('handles end of year', () => {
    expect(formatDate('2026-12-31')).toBe('Dec 31')
  })
})

describe('getMonthYear', () => {
  it('returns month and year', () => {
    const date = new Date(2026, 6, 1)
    expect(getMonthYear(date)).toBe('July 2026')
  })
})

describe('computeCategoryBreakdown', () => {
  it('groups expenses by category with percentages', () => {
    const result = computeCategoryBreakdown(mockExpenses, 'expense')
    expect(result).toHaveLength(2)

    const food = result.find((r) => r.category === 'Food')
    expect(food?.amount).toBe(700)
    expect(food?.percentage).toBeCloseTo(70, 1)

    const transport = result.find((r) => r.category === 'Transport')
    expect(transport?.amount).toBe(300)
    expect(transport?.percentage).toBeCloseTo(30, 1)
  })

  it('returns empty array when no matching expenses', () => {
    const result = computeCategoryBreakdown(
      mockExpenses.filter((e) => e.type === 'expense'),
      'income',
    )
    expect(result).toHaveLength(0)
  })

  it('returns empty array when total is zero', () => {
    const result = computeCategoryBreakdown([], 'expense')
    expect(result).toHaveLength(0)
  })

  it('sorts categories by amount descending', () => {
    const result = computeCategoryBreakdown(mockExpenses, 'expense')
    expect(result[0].category).toBe('Food')
    expect(result[1].category).toBe('Transport')
  })

  it('works for income type', () => {
    const result = computeCategoryBreakdown(mockExpenses, 'income')
    expect(result).toHaveLength(1)
    expect(result[0].category).toBe('Salary')
    expect(result[0].amount).toBe(5000)
  })
})

describe('date strings', () => {
  it('parses as a local date and round-trips', () => {
    const date = parseLocalDate('2026-07-01')
    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([
      2026, 6, 1,
    ])
    expect(dateToString(date)).toBe('2026-07-01')
  })
})
