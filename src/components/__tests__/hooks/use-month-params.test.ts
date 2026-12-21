import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  useMonthParams,
  useMonthlyExpenses,
  useMonthlyTotals,
} from '../../../hooks/use-month-params'
import { dateToString } from '../../expenses/types'
import type { Expense } from '../../expenses/types'

const expense = (
  id: number,
  date: string,
  amount: number,
  type: Expense['type'] = 'expense',
): Expense => ({
  id,
  date,
  amount,
  type,
  user_id: '1',
  description: '',
  category: type === 'income' ? 'Salary' : 'Food',
  tag_ids: [],
  created_at: '',
})

describe('useMonthParams', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 21))
  })
  afterEach(() => vi.useRealTimers())

  const shown = () => {
    const { result, unmount } = renderHook(() => useMonthParams())
    const month = dateToString(result.current.currentMonth)
    unmount()
    return month
  }

  it('remembers the selected month across mounts', () => {
    const first = renderHook(() => useMonthParams())
    act(() => first.result.current.goPrevMonth())
    first.unmount()

    expect(shown()).toBe('2026-11-01')
    // The same month, not "one month back", once the calendar moves on.
    vi.setSystemTime(new Date(2027, 0, 5))
    expect(shown()).toBe('2026-11-01')
  })

  it('follows the calendar when left on the current month', () => {
    const { result, unmount } = renderHook(() => useMonthParams())
    act(() => result.current.goPrevMonth())
    act(() => result.current.goNextMonth())
    unmount()

    vi.setSystemTime(new Date(2027, 0, 5))
    expect(shown()).toBe('2027-01-01')
  })
})

describe('useMonthlyExpenses', () => {
  it('keeps the first and last day of the month and drops neighbours', () => {
    const all = [
      expense(1, '2026-06-30', 1),
      expense(2, '2026-07-01', 1),
      expense(3, '2026-07-31', 1),
      expense(4, '2026-08-01', 1),
      expense(5, '2025-07-15', 1),
    ]
    const month = new Date(2026, 6, 1)
    const { result } = renderHook(() => useMonthlyExpenses(all, month))
    expect(result.current.map((e) => e.id)).toEqual([2, 3])
  })
})

describe('useMonthlyTotals', () => {
  it('nets income against spending', () => {
    const rows = [
      expense(1, '2026-07-01', 1000, 'income'),
      expense(2, '2026-07-02', 250),
    ]
    const { result } = renderHook(() => useMonthlyTotals(rows))
    expect(result.current).toMatchObject({
      total: 750,
      totalIncome: 1000,
      totalExpense: 250,
    })
  })
})
