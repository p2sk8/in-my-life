import { ChevronLeft, ChevronRight, BarChart3 } from 'lucide-react'

import { AnimatedNumber } from '#/components/animated-number'
import { formatCurrency, getMonthYear } from './types'

interface HeaderProps {
  currentMonth: Date
  monthlyTotal: number
  totalIncome: number
  totalExpense: number
  onPrevMonth: () => void
  onNextMonth: () => void
  onOpenSummary: () => void
}

export function Header({
  currentMonth,
  monthlyTotal,
  totalIncome,
  totalExpense,
  onPrevMonth,
  onNextMonth,
  onOpenSummary,
}: HeaderProps) {
  return (
    <div className="rounded-2xl bg-base-100 p-5 shadow-xs border border-base-200 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            onClick={onPrevMonth}
            className="btn btn-ghost btn-sm btn-square text-base-content/60"
            aria-label="Previous month"
          >
            <ChevronLeft className="size-5" />
          </button>
          <p className="text-base md:text-lg font-bold whitespace-nowrap text-base-content">
            {getMonthYear(currentMonth)}
          </p>
          <button
            onClick={onNextMonth}
            className="btn btn-ghost btn-sm btn-square text-base-content/60"
            aria-label="Next month"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <div className="text-right">
          <p className="text-xl md:text-2xl font-bold tabular-nums text-base-content">
            <AnimatedNumber
              value={Math.round(monthlyTotal)}
              format={(v) => formatCurrency(v)}
            />
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-base-200 pt-3">
        <div className="flex items-center gap-1.5 text-sm">
          <span className="size-2 rounded-full bg-success" />
          <span className="text-base-content/60">Receive</span>
          <span className="font-medium text-success">
            <AnimatedNumber
              value={Math.round(totalIncome)}
              format={(v) => formatCurrency(v)}
            />
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-sm">
          <span className="size-2 rounded-full bg-error" />
          <span className="text-base-content/60">Spend</span>
          <span className="font-medium text-error">
            <AnimatedNumber
              value={Math.round(totalExpense)}
              format={(v) => formatCurrency(v)}
            />
          </span>
        </div>
      </div>
      <button
        onClick={onOpenSummary}
        className="btn btn-soft btn-sm btn-block flex md:hidden gap-2"
      >
        <BarChart3 className="size-4" />
        Summary
      </button>
    </div>
  )
}
