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
  MoreHorizontal,
  type LucideIcon,
} from 'lucide-react'

export interface Expense {
  id: number
  user_id: string
  type: 'income' | 'expense'
  amount: number
  description: string
  category: string
  date: string
  created_at: string
}

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Utilities',
  'Entertainment',
  'Shopping',
  'Health',
  'Other',
] as const

export const INCOME_CATEGORIES = [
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
  Salary: Briefcase,
  Freelance: Laptop,
  Investment: TrendingUp,
  Gift,
  Refund: RotateCcw,
  Other: MoreHorizontal,
}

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
