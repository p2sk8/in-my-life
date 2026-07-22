import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatCurrency, getMonthYear } from './types'

interface HeaderProps {
  currentMonth: Date
  monthlyTotal: number
  onPrevMonth: () => void
  onNextMonth: () => void
}

export function Header({
  currentMonth,
  monthlyTotal,
  onPrevMonth,
  onNextMonth,
}: HeaderProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-base-100 p-5 shadow-xs border border-base-200">
      <div className="flex items-center gap-2">
        <button
          onClick={onPrevMonth}
          className="btn btn-ghost btn-sm btn-square text-base-content/40"
          aria-label="Previous month"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className="text-lg font-bold text-base-content">
          {getMonthYear(currentMonth)}
        </p>
        <button
          onClick={onNextMonth}
          className="btn btn-ghost btn-sm btn-square text-base-content/40"
          aria-label="Next month"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold text-base-content">
          {formatCurrency(monthlyTotal)}
        </p>
      </div>
    </div>
  )
}
