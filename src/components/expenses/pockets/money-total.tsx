import { formatMoney, totalMoney } from './types'
import type { Expense } from '../types'
import type { Pocket } from './types'

/** All the money in the pockets. Shows nothing until one has an amount set. */
export function MoneyTotal({
  pockets,
  expenses,
  className = '',
}: {
  pockets: Pocket[]
  expenses: Expense[]
  className?: string
}) {
  const total = totalMoney(pockets, expenses)
  if (!total) return null
  return (
    <div className={className}>
      <p className="text-sm text-base-content/70">Total money</p>
      <p
        className={`text-2xl font-semibold tabular-nums ${total.money < 0 ? 'text-danger' : ''}`}
      >
        {formatMoney(total.money)}
      </p>
      {total.unset > 0 && (
        <p className="text-xs text-base-content/70">
          Without {total.unset} {total.unset === 1 ? 'pocket' : 'pockets'} whose
          money is not set
        </p>
      )}
    </div>
  )
}
