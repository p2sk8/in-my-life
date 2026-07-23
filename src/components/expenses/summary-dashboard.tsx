import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

import { CATEGORY_ICONS, formatCurrency, getMonthYear } from './types'
import type { CategoryBreakdownItem } from './types'

interface SummaryDashboardProps {
  currentMonth: Date
  totalIncome: number
  totalExpense: number
  incomeBreakdown: CategoryBreakdownItem[]
  expenseBreakdown: CategoryBreakdownItem[]
  onPrevMonth: () => void
  onNextMonth: () => void
  isSidebar?: boolean
}

function DonutChart({
  items,
  total,
  label,
}: {
  items: CategoryBreakdownItem[]
  total: number
  label: string
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="relative size-32 rounded-full bg-base-200" />
        <p className="text-sm text-base-content/40">{label}</p>
      </div>
    )
  }

  const segments = items
    .filter((i) => i.percentage > 0)
    .sort((a, b) => b.percentage - a.percentage)

  if (segments.length === 0) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="relative size-32 rounded-full bg-base-200" />
        <p className="text-sm text-base-content/40">{label}</p>
      </div>
    )
  }

  let cumulative = 0
  const gradientParts = segments.map((item) => {
    const start = cumulative
    cumulative += item.percentage
    return `${item.color} ${start}% ${cumulative}%`
  })

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative flex size-32 items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: `conic-gradient(${gradientParts.join(', ')})` }}
        />
        <div className="relative z-10 flex size-20 items-center justify-center rounded-full bg-base-100">
          <span className="text-sm font-bold text-base-content">
            {formatCurrency(total)}
          </span>
        </div>
      </div>
      <p className="text-sm text-base-content/60">{label}</p>
    </div>
  )
}

function CategoryList({
  items,
  total,
}: {
  items: CategoryBreakdownItem[]
  total: number
}) {
  if (items.length === 0) {
    return (
      <p className="py-2 text-center text-sm text-base-content/40">
        No data
      </p>
    )
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const Icon = CATEGORY_ICONS[item.category]
        const pct = total > 0 ? (item.amount / total) * 100 : 0
        return (
          <div key={item.category} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Icon className="size-4" style={{ color: item.color }} />
                <span className="text-base-content/80">{item.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-base-content">
                  {formatCurrency(item.amount)}
                </span>
                <span className="w-10 text-right text-base-content/40 tabular-nums">
                  {pct.toFixed(0)}%
                </span>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-base-200">
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                style={{ backgroundColor: item.color }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function SummaryDashboard({
  currentMonth,
  totalIncome,
  totalExpense,
  incomeBreakdown,
  expenseBreakdown,
  onPrevMonth,
  onNextMonth,
  isSidebar = false,
}: SummaryDashboardProps) {
  return (
    <div className={`space-y-5 ${isSidebar ? '' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevMonth}
            className="btn btn-ghost btn-xs btn-square text-base-content/40"
            aria-label="Previous month"
          >
            <ChevronLeft className="size-4" />
          </button>
          <p className="font-bold text-base-content">
            {getMonthYear(currentMonth)}
          </p>
          <button
            onClick={onNextMonth}
            className="btn btn-ghost btn-xs btn-square text-base-content/40"
            aria-label="Next month"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
        <p className="font-bold text-base-content">
          {formatCurrency(totalIncome - totalExpense)}
        </p>
      </div>

      <div className={`grid gap-6 ${isSidebar ? 'grid-cols-1' : 'grid-cols-2'}`}>
        <DonutChart
          items={expenseBreakdown}
          total={totalExpense}
          label="Expenses"
        />
        <DonutChart
          items={incomeBreakdown}
          total={totalIncome}
          label="Income"
        />
      </div>

      {expenseBreakdown.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-base-content/40">
            Expenses
          </p>
          <CategoryList items={expenseBreakdown} total={totalExpense} />
        </div>
      )}

      {incomeBreakdown.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-base-content/40">
            Income
          </p>
          <CategoryList items={incomeBreakdown} total={totalIncome} />
        </div>
      )}
    </div>
  )
}
