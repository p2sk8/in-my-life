import type { Expense } from './types'

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'highest', label: 'Highest' },
  { value: 'lowest', label: 'Lowest' },
  { value: 'income', label: 'Income first' },
  { value: 'expense', label: 'Expense first' },
  { value: 'category', label: 'Category A-Z' },
] as const

export type SortKey = (typeof SORT_OPTIONS)[number]['value']

const byNewest = (a: Expense, b: Expense) =>
  b.date.localeCompare(a.date) || b.created_at.localeCompare(a.created_at)

export function sortExpenses(expenses: Expense[], sortBy: SortKey) {
  return [...expenses].sort((a, b) => {
    switch (sortBy) {
      case 'oldest':
        return -byNewest(a, b)
      case 'highest':
        return Number(b.amount) - Number(a.amount) || byNewest(a, b)
      case 'lowest':
        return Number(a.amount) - Number(b.amount) || byNewest(a, b)
      case 'income':
      case 'expense':
        return (
          (a.type === sortBy ? 0 : 1) - (b.type === sortBy ? 0 : 1) ||
          byNewest(a, b)
        )
      case 'category':
        return a.category.localeCompare(b.category) || byNewest(a, b)
      default:
        return byNewest(a, b)
    }
  })
}

export function filterExpenses(
  expenses: Expense[],
  category: string | null,
  query: string,
) {
  const needle = query.toLowerCase()
  return expenses.filter(
    (e) =>
      (!category || e.category === category) &&
      e.description.toLowerCase().includes(needle),
  )
}

/** Groups by date, keeping the order the expenses arrive in. */
export function groupByDay(expenses: Expense[]) {
  const groups = new Map<string, Expense[]>()
  for (const expense of expenses) {
    const group = groups.get(expense.date)
    if (group) group.push(expense)
    else groups.set(expense.date, [expense])
  }
  return Array.from(groups.entries())
}
