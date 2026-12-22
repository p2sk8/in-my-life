import { Card } from '#/components/shared/card'
import { MonthNav } from '#/components/shared/month-nav'
import { formatCurrency, getMonthYear } from './types'
import type { CategoryBreakdownItem, Expense } from './types'
import { CategoryBreakdown } from './category-breakdown'
import { DonutChart, ExpensesChart } from './lazy-charts'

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
  const donuts = (
    <div className={`grid grid-cols-2 ${isSidebar ? 'gap-2' : 'gap-6'}`}>
      <DonutChart
        items={expenseBreakdown}
        total={totalExpense}
        label="Spending"
        size={isSidebar ? 112 : 128}
      />
      <DonutChart
        items={incomeBreakdown}
        total={totalIncome}
        label="Income"
        size={isSidebar ? 112 : 128}
      />
    </div>
  )
  const hasCategories = expenseBreakdown.length + incomeBreakdown.length > 0
  const categories = (
    <>
      <CategoryBreakdown
        title="Spending"
        items={expenseBreakdown}
        total={totalExpense}
      />
      <CategoryBreakdown
        title="Income"
        items={incomeBreakdown}
        total={totalIncome}
      />
    </>
  )

  if (isSidebar) {
    return (
      <Card className="space-y-5">
        {donuts}
        {categories}
      </Card>
    )
  }

  return (
    <>
      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <MonthNav onPrev={onPrevMonth} onNext={onNextMonth}>
            <p className="font-semibold whitespace-nowrap">
              {getMonthYear(currentMonth)}
            </p>
          </MonthNav>
          <p className="text-lg font-bold tabular-nums">
            {formatCurrency(totalIncome - totalExpense)}
          </p>
        </div>
        {donuts}
      </Card>
      {hasCategories && <Card className="space-y-6">{categories}</Card>}
      {expenses && (
        <Card>
          <ExpensesChart expenses={expenses} currentMonth={currentMonth} />
        </Card>
      )}
    </>
  )
}
