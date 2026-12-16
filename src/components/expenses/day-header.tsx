import { formatCurrency, parseLocalDate } from './types'
import type { Expense } from './types'

export function DayHeader({
  date,
  expenses,
}: {
  date: string
  expenses: Expense[]
}) {
  const dayIncome = expenses
    .filter((e) => e.type === 'income')
    .reduce((s, e) => s + Number(e.amount), 0)
  const dayExpense = expenses
    .filter((e) => e.type === 'expense')
    .reduce((s, e) => s + Number(e.amount), 0)
  const dayNet = dayIncome - dayExpense
  return (
    <div className="mb-1.5 flex items-center justify-between border-b border-base-300 pb-1.5">
      <span className="text-xs font-semibold text-base-content/70">
        {parseLocalDate(date).toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        })}
      </span>
      <div className="flex items-center gap-2 text-xs">
        {dayIncome > 0 && (
          <span className="text-success">+{formatCurrency(dayIncome)}</span>
        )}
        {dayExpense > 0 && (
          <span className="text-error">-{formatCurrency(dayExpense)}</span>
        )}
        {dayIncome > 0 && dayExpense > 0 && (
          <span className={dayNet >= 0 ? 'text-base-content/50' : 'text-error'}>
            {dayNet >= 0 ? '+' : ''}
            {formatCurrency(dayNet)}
          </span>
        )}
      </div>
    </div>
  )
}
