import { parseLocalDate } from './types'
import type { Expense } from './types'

/** Spending per day of the month, split by category, plus the categories seen. */
export function buildDailySpending(expenses: Expense[], currentMonth: Date) {
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const dayTotals = new Map<number, Record<string, number>>()
  const categories = new Set<string>()

  for (const e of expenses) {
    const d = parseLocalDate(e.date)
    if (
      e.type !== 'expense' ||
      d.getMonth() !== month ||
      d.getFullYear() !== year
    )
      continue

    const day = d.getDate()
    const entry = dayTotals.get(day) ?? {}
    const amount = Number(e.amount)
    entry[e.category] = (entry[e.category] || 0) + amount
    entry.total = (entry.total || 0) + amount
    dayTotals.set(day, entry)
    categories.add(e.category)
  }

  const data: Record<string, number>[] = []
  for (let day = 1; day <= daysInMonth; day++) {
    data.push({ day, ...dayTotals.get(day) })
  }

  return { data, categories: Array.from(categories).sort(), daysInMonth }
}
