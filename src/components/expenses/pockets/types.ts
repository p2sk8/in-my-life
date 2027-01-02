import { formatAmount, parseLocalDate } from '../types'
import type { Expense } from '../types'

export interface Pocket {
  id: number
  user_id: string
  name: string
  /** A key of `TAG_ICONS`. */
  icon: string
  /** A picture shown in place of the icon. */
  logo_url: string | null
  /** Baht for each calendar month, or null for no limit. */
  monthly_limit: number | null
  /** What the user said is in it, or null. See `moneyIn` for what is now. */
  balance: number | null
  /** When `balance` was saved; filled in by the database. */
  balance_set_at: string | null
  /** Transferred in less transferred out since then; see `movedSince`. */
  moved?: number
  created_at: string
}

/** Fields the forms submit. */
export type PocketInput = Pick<
  Pocket,
  'name' | 'icon' | 'logo_url' | 'monthly_limit'
> & {
  /** Left out when unchanged, as saving it starts counting expenses anew. */
  balance?: number | null
}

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

/** Money moved from one pocket to another. A deleted pocket is null. */
export interface Transfer {
  id: number
  from_pocket: number | null
  to_pocket: number | null
  amount: number
  created_at: string
}

export type TransferInput = {
  from_pocket: number
  to_pocket: number
  amount: number
}

/** What transfers brought into a pocket, less what they took, since `since`. */
export function movedSince(
  id: number,
  since: string | null,
  transfers: Transfer[],
): number {
  const start = Date.parse(since ?? '')
  const moved = transfers.reduce((sum, transfer) => {
    if (!(Date.parse(transfer.created_at) > start)) return sum
    if (transfer.to_pocket === id) return sum + Number(transfer.amount)
    if (transfer.from_pocket === id) return sum - Number(transfer.amount)
    return sum
  }, 0)
  return Math.round(moved * 100) / 100
}

/**
 * The amount last set, with what transfers moved and less the expenses added
 * since; null if never set.
 */
export function moneyIn(
  { id, balance, balance_set_at, moved = 0 }: Pocket,
  expenses: Expense[],
): number | null {
  if (balance == null) return null
  const since = Date.parse(balance_set_at ?? '')
  const left = expenses.reduce(
    (sum, e) =>
      e.type === 'expense' &&
      e.pocket_id === id &&
      Date.parse(e.created_at) > since
        ? sum - Number(e.amount)
        : sum,
    Number(balance) + moved,
  )
  return Math.round(left * 100) / 100
}

/** As `formatAmount`, with the sign before the baht. */
export const formatMoney = (amount: number) =>
  `${amount < 0 ? '-' : ''}${formatAmount(Math.abs(amount))}`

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

/** An empty box is null; `undefined` is something that cannot be saved. */
export function parseMoney(text: string): number | null | undefined {
  if (text.trim() === '') return null
  const value = Math.round(Number(text) * 100) / 100
  return value >= 0 && value <= 1_000_000_000 ? value : undefined
}

/** As `parseMoney`, but a limit of zero makes no sense. */
export function parseLimit(text: string): number | null | undefined {
  return parseMoney(text) === 0 ? undefined : parseMoney(text)
}

export const isNameTaken = (name: string, others: Pocket[]) =>
  others.some(
    (other) => other.name.trim().toLowerCase() === name.trim().toLowerCase(),
  )

/** The money in all pockets, and how many have none set; null if all do. */
export function totalMoney(
  pockets: Pocket[],
  expenses: Expense[],
): { money: number; unset: number } | null {
  const amounts = pockets
    .map((pocket) => moneyIn(pocket, expenses))
    .filter((money) => money !== null)
  if (amounts.length === 0) return null
  const sum = amounts.reduce((total, money) => total + money, 0)
  return {
    money: Math.round(sum * 100) / 100,
    unset: pockets.length - amounts.length,
  }
}
