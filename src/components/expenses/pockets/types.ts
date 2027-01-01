import { formatAmount, parseLocalDate } from '../types'
import type { Expense } from '../types'

export interface Pocket {
  id: number
  user_id: string
  name: string
  /** A key of `TAG_ICONS`. */
  icon: string
  /** Baht for each calendar month, or null for no limit. */
  monthly_limit: number | null
  created_at: string
}

/** Fields the forms submit. */
export type PocketInput = Pick<Pocket, 'name' | 'icon' | 'monthly_limit'>

/** The icons a pocket can have, from those of the tags. */
export const POCKET_ICONS = [
  'utensils',
  'coffee',
  'car',
  'train-front',
  'plane',
  'house',
  'shopping-bag',
  'shopping-cart',
  'heart',
  'dumbbell',
  'gamepad',
  'gift',
]

/** What was spent from each pocket in the month of `month`, by pocket id. */
export function spentByPocket(
  expenses: Expense[],
  month: Date,
): Map<number, number> {
  const spent = new Map<number, number>()
  for (const { type, pocket_id, date, amount } of expenses) {
    if (type !== 'expense' || pocket_id == null) continue
    const day = parseLocalDate(date)
    if (
      day.getMonth() !== month.getMonth() ||
      day.getFullYear() !== month.getFullYear()
    ) {
      continue
    }
    // Whole satang, as adding fractions drifts.
    const sum = (spent.get(pocket_id) ?? 0) + Number(amount)
    spent.set(pocket_id, Math.round(sum * 100) / 100)
  }
  return spent
}

export interface PocketStatus {
  spent: number
  isOver: boolean
  /** Share of the limit used, 0 to 1 and beyond; null without a limit. */
  used: number | null
  /** "฿150 left", "฿420 over" or "No limit". */
  label: string
}

export function pocketStatus(
  { monthly_limit }: Pick<Pocket, 'monthly_limit'>,
  spent: number,
): PocketStatus {
  if (monthly_limit === null) {
    return { spent, isOver: false, used: null, label: 'No limit' }
  }
  const limit = Number(monthly_limit)
  const left = Math.round((limit - spent) * 100) / 100
  return {
    spent,
    isOver: left < 0,
    used: spent / limit,
    label:
      left < 0 ? `${formatAmount(-left)} over` : `${formatAmount(left)} left`,
  }
}

/** Nearest to or furthest past its limit first; those without one last. */
export const byUse = (pockets: Pocket[], spent: Map<number, number>) => {
  const use = (pocket: Pocket) =>
    pocketStatus(pocket, spent.get(pocket.id) ?? 0).used ?? -1
  return [...pockets].sort((a, b) => use(b) - use(a))
}

/** An empty box is no limit; `undefined` is something that cannot be saved. */
export function parseLimit(text: string): number | null | undefined {
  if (text.trim() === '') return null
  const value = Math.round(Number(text) * 100) / 100
  return value > 0 && value <= 1_000_000_000 ? value : undefined
}

export const isNameTaken = (name: string, others: Pocket[]) =>
  others.some(
    (other) => other.name.trim().toLowerCase() === name.trim().toLowerCase(),
  )
