import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Expense } from '#/components/expenses/types'
import { computeCategoryBreakdown } from '#/components/expenses/types'

const today = new Date()
const STORAGE_KEY = 'expenses-month-offset'

function getStoredOffset(): number {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0
  } catch {
    return 0
  }
}

function storeOffset(offset: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(offset))
  } catch {}
}

export function useMonthParams() {
  const [monthOffset, setMonthOffset] = useState(getStoredOffset)

  useEffect(() => {
    storeOffset(monthOffset)
  }, [monthOffset])

  const currentMonth = useMemo(
    () => new Date(today.getFullYear(), today.getMonth() + monthOffset, 1),
    [monthOffset],
  )

  const goPrevMonth = useCallback(() => {
    setMonthOffset((m) => {
      const next = m - 1
      storeOffset(next)
      return next
    })
  }, [])

  const goNextMonth = useCallback(() => {
    setMonthOffset((m) => {
      const next = m + 1
      storeOffset(next)
      return next
    })
  }, [])

  return { monthOffset, setMonthOffset, currentMonth, goPrevMonth, goNextMonth }
}

export function useMonthlyExpenses(expenses: Expense[] | undefined, currentMonth: Date) {
  return useMemo(() => {
    if (!expenses) return []
    return expenses.filter((e) => {
      const d = new Date(e.date)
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

    return { total, totalIncome, totalExpense, incomeBreakdown, expenseBreakdown }
  }, [monthlyExpenses])
}