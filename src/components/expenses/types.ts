export interface Expense {
  id: number
  user_id: string
  amount: number
  description: string
  category: string
  date: string
  created_at: string
}

export const CATEGORIES = [
  'Food',
  'Transport',
  'Utilities',
  'Entertainment',
  'Shopping',
  'Health',
  'Other',
] as const

export function formatCurrency(amount: number) {
  return '\u0e3f' + amount.toFixed(2)
}

export function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function getMonthYear(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}
