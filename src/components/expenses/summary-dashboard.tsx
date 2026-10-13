import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import { CATEGORY_ICONS, formatCurrency, getMonthYear } from './types'
import type { CategoryBreakdownItem, Expense } from './types'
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

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative flex size-32 items-center justify-center">
        <ResponsiveContainer width={128} height={128}>
          <PieChart>
            <Pie
              data={items}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={36}
              outerRadius={60}
              animationBegin={0}
              animationDuration={700}
              strokeWidth={0}
            >
              {items.map((item) => (
                <Cell key={item.category} fill={item.color} />
              ))}
            </Pie>
            <Tooltip
              wrapperStyle={{ zIndex: 9999 }}
              contentStyle={{
                backgroundColor: 'var(--color-base-100)',
                border: '1px solid var(--color-base-300)',
                borderRadius: 'var(--radius-box, 0.5rem)',
                fontSize: '13px',
              }}
              formatter={(value) => formatCurrency(Number(value))}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute flex size-20 items-center justify-center rounded-full">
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
  expenses,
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

      {!isSidebar && expenses && (
        <ExpensesChart expenses={expenses} currentMonth={currentMonth} />
      )}
    </div>
  )
}
