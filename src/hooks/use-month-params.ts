import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import type { Expense } from '#/components/expenses/types'
import {
  computeCategoryBreakdown,
  dateToString,
  parseLocalDate,
} from '#/components/expenses/types'

const STORAGE_KEY = 'expenses-month'

const startOfMonth = (date: Date, offset = 0) =>
  new Date(date.getFullYear(), date.getMonth() + offset, 1)

/** The month left open last time, or null for the current month. */
function readStoredMonth(): Date | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored && /^\d{4}-\d{2}$/.test(stored)
      ? parseLocalDate(`${stored}-01`)
      : null
  } catch {
    return null
  }
}

/** The current month is not stored, so that it moves on with the calendar. */
function storeMonth(month: Date) {
  try {
    if (month.getTime() === startOfMonth(new Date()).getTime()) {
      localStorage.removeItem(STORAGE_KEY)
    } else {
      localStorage.setItem(STORAGE_KEY, dateToString(month).slice(0, 7))
    }
  } catch {}
}

export function useMonthParams() {
  const [currentMonth, setCurrentMonth] = useState(() =>
    startOfMonth(new Date()),
  )

  // Read after hydration, as the server knows neither the stored month nor the
  // user's date; before paint, so that no other month flashes by.
  useLayoutEffect(() => {
    setCurrentMonth(readStoredMonth() ?? startOfMonth(new Date()))
  }, [])

  const go = useCallback(
    (offset: number) => {
      const next = startOfMonth(currentMonth, offset)
      storeMonth(next)
      setCurrentMonth(next)
    },
    [currentMonth],
  )
  const goPrevMonth = useCallback(() => go(-1), [go])
  const goNextMonth = useCallback(() => go(1), [go])

  return { currentMonth, goPrevMonth, goNextMonth }
}

export function useMonthlyExpenses(
  expenses: Expense[] | undefined,
  currentMonth: Date,
) {
  return useMemo(() => {
    if (!expenses) return []
    return expenses.filter((e) => {
      const d = parseLocalDate(e.date)
      return (
        d.getMonth() === currentMonth.getMonth() &&
        d.getFullYear() === currentMonth.getFullYear()
      )
    })
  }, [expenses, currentMonth])
}

export function useMonthlyTotals(monthlyExpenses: Expense[]) {
  return useMemo(() => {
    const total = monthlyExpenses.reduce(
      (sum, e) =>
        e.type === 'income' ? sum + Number(e.amount) : sum - Number(e.amount),
      0,
    )

    const totalIncome = monthlyExpenses
      .filter((e) => e.type === 'income')
      .reduce((sum, e) => sum + Number(e.amount), 0)

    const totalExpense = monthlyExpenses
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + Number(e.amount), 0)

    const incomeBreakdown = computeCategoryBreakdown(monthlyExpenses, 'income')
    const expenseBreakdown = computeCategoryBreakdown(
      monthlyExpenses,
      'expense',
    )

    return {
      total,
      totalIncome,
      totalExpense,
      incomeBreakdown,
      expenseBreakdown,
    }
  }, [monthlyExpenses])
}
