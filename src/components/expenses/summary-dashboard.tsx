import { ChevronLeft, ChevronRight } from 'lucide-react'

import { formatCurrency, getMonthYear } from './types'
import type { CategoryBreakdownItem, Expense } from './types'
import { CategoryBreakdown } from './category-breakdown'
import { DonutChart } from './donut-chart'
import { ExpensesChart } from './expenses-chart'

interface SummaryDashboardProps {
  currentMonth: Date
  totalIncome: number
  totalExpense: number
  incomeBreakdown: CategoryBreakdownItem[]
  expenseBreakdown: CategoryBreakdownItem[]
  onPrevMonth: () => void
  onNextMonth: () => void
  isSidebar?: boolean
  expenses?: Expense[]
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
  expenses,
}: SummaryDashboardProps) {
  return (
    <div className="space-y-5">
      {!isSidebar && (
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
      )}

      <div className={`grid grid-cols-2 ${isSidebar ? 'gap-2' : 'gap-6'}`}>
        <DonutChart
          items={expenseBreakdown}
          total={totalExpense}
          label="Expenses"
          size={isSidebar ? 112 : 128}
        />
        <DonutChart
          items={incomeBreakdown}
          total={totalIncome}
          label="Income"
          size={isSidebar ? 112 : 128}
        />
      </div>

      <CategoryBreakdown
        title="Expenses"
        items={expenseBreakdown}
        total={totalExpense}
      />
      <CategoryBreakdown
        title="Income"
        items={incomeBreakdown}
        total={totalIncome}
      />

      {!isSidebar && expenses && (
        <ExpensesChart expenses={expenses} currentMonth={currentMonth} />
      )}
    </div>
  )
}
