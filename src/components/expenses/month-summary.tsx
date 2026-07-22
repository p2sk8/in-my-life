import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatCurrency, getMonthYear } from './types'

interface MonthSummaryProps {
  currentMonth: Date
  monthlyTotal: number
  categoryTotals: Record<string, number>
  onPrevMonth: () => void
  onNextMonth: () => void
}

export function MonthSummary({
  currentMonth,
  monthlyTotal,
  categoryTotals,
  onPrevMonth,
  onNextMonth,
}: MonthSummaryProps) {
  const sortedCategories = Object.entries(categoryTotals).sort(
    ([, a], [, b]) => b - a,
  )

  return (
    <div className="rounded-xl bg-base-100 p-4 md:p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <button
          onClick={onPrevMonth}
          className="btn btn-ghost btn-sm btn-square transition-all duration-200 active:scale-90"
          aria-label="Previous month"
        >
          <ChevronLeft className="size-4" />
        </button>
        <h2 className="text-base md:text-lg font-medium">
          {getMonthYear(currentMonth)}
        </h2>
        <button
          onClick={onNextMonth}
          className="btn btn-ghost btn-sm btn-square transition-all duration-200 active:scale-90"
          aria-label="Next month"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      <p className="mt-2 text-center font-['DM_Serif_Display'] text-3xl md:text-4xl tracking-tight">
        {formatCurrency(monthlyTotal)}
      </p>
      <p className="text-center text-xs text-base-content/40">total spent</p>

      {sortedCategories.length > 0 && (
        <div className="mt-4 space-y-1.5">
          {sortedCategories.map(([cat, total]) => (
            <div
              key={cat}
              className="flex items-center justify-between text-xs md:text-sm"
            >
              <span className="text-base-content/60">{cat}</span>
              <span className="font-medium">{formatCurrency(total)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
