import {
  UtensilsCrossed,
  Car,
  Zap,
  Film,
  ShoppingBag,
  Heart,
  Briefcase,
  Laptop,
  TrendingUp,
  Gift,
  RotateCcw,
  ShoppingBasket,
  GraduationCap,
  MoreHorizontal,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Expense {
  id: number
  user_id: string
  type: 'income' | 'expense'
  amount: number
  description: string
  category: string
  tag_ids: number[]
  date: string
  created_at: string
}

/** Fields the add and edit forms submit. */
export interface TransactionInput {
  amount: number
  type: 'income' | 'expense'
  description: string
  category: string
  tag_ids: number[]
  date: string
}

export interface Tag {
  id: number
  /** Null for universal tags, which every user can use. */
  user_id: string | null
  name: string
  icon: string | null
  logo_url: string | null
  created_at: string
}

const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Utilities',
  'Entertainment',
  'Shopping',
  'Health',
  'Necessities',
  'Education',
  'Other',
] as const

const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Gift',
  'Refund',
] as const

export const ALL_CATEGORIES = [
  ...EXPENSE_CATEGORIES,
  ...INCOME_CATEGORIES,
] as const

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#EF4444',
  Transport: '#F59E0B',
  Utilities: '#6366F1',
  Entertainment: '#EC4899',
  Shopping: '#8B5CF6',
  Health: '#10B981',
  Necessities: '#84CC16',
  Education: '#F97316',
  Salary: '#10B981',
  Freelance: '#3B82F6',
  Investment: '#8B5CF6',
  Gift: '#F59E0B',
  Refund: '#6366F1',
  Other: '#6B7280',
}

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Food: UtensilsCrossed,
  Transport: Car,
  Utilities: Zap,
  Entertainment: Film,
  Shopping: ShoppingBag,
  Health: Heart,
  Necessities: ShoppingBasket,
  Education: GraduationCap,
  Salary: Briefcase,
  Freelance: Laptop,
  Investment: TrendingUp,
  Gift,
  Refund: RotateCcw,
  Other: MoreHorizontal,
}

export interface CategoryBreakdownItem {
  category: string
  type: 'income' | 'expense'
  amount: number
  percentage: number
  color: string
}

export function computeCategoryBreakdown(
  expenses: Expense[],
  type: 'income' | 'expense',
): CategoryBreakdownItem[] {
  const filtered = expenses.filter((e) => e.type === type)
  const total = filtered.reduce((sum, e) => sum + Number(e.amount), 0)
  if (total === 0) return []

  const grouped = new Map<string, number>()
  for (const e of filtered) {
    grouped.set(e.category, (grouped.get(e.category) || 0) + Number(e.amount))
  }

  return Array.from(grouped.entries())
    .map(([category, amount]) => ({
      category,
      type,
      amount,
      percentage: (amount / total) * 100,
      color: CATEGORY_COLORS[category] || '#6B7280',
    }))
    .sort((a, b) => b.amount - a.amount)
}

/** Whole baht, for totals and charts. */
export function formatCurrency(amount: number) {
  const baht = Math.round(Math.abs(amount))
  return `${amount < 0 && baht > 0 ? '-' : ''}\u0e3f${baht.toLocaleString('en-US')}`
}

/** What was entered, with its satang if it has any. */
export function formatAmount(amount: number) {
  const digits = Number.isInteger(amount) ? 0 : 2
  return `\u0e3f${amount.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`
}

/** Parse a `YYYY-MM-DD` string as a local date (avoids UTC day shifts). */
export function parseLocalDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function formatDate(dateStr: string) {
  const d = parseLocalDate(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function getMonthYear(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

export function dateToString(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
