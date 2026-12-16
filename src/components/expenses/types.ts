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
  Wallet,
  Banknote,
  Smartphone,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Expense {
  id: number
  user_id: string
  type: 'income' | 'expense'
  amount: number
  description: string
  category: string
  brand_id?: number | null
  source?: string | null
  date: string
  created_at: string
}

/** Fields the add and edit forms submit. */
export interface TransactionInput {
  amount: number
  type: 'income' | 'expense'
  description: string
  category: string
  brand_id?: number | null
  source?: string | null
  date: string
}

export interface Brand {
  id: number
  user_id: string
  name: string
  logo_url?: string | null
  category: string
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

const SOURCE_ICONS: Partial<Record<string, LucideIcon>> = {
  Cash: Banknote,
  'Mobile Banking': Smartphone,
}

const SOURCE_COLORS: Partial<Record<string, string>> = {
  Cash: '#10B981',
  'Mobile Banking': '#3B82F6',
}

export const DEFAULT_SOURCES = ['Cash', 'Mobile Banking'] as const

export function getSourceIcon(name: string): LucideIcon {
  return SOURCE_ICONS[name] ?? Wallet
}

export function getSourceColor(name: string): string {
  return SOURCE_COLORS[name] ?? '#8B5CF6'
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

export function formatCurrency(amount: number) {
  return '\u0e3f' + amount.toLocaleString('en-US', { maximumFractionDigits: 0 })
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
