import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'

import { requireAuth } from '#/lib/auth'
import { expensesQueryOptions } from '#/queries/expenses'
import {
  useMonthParams,
  useMonthlyExpenses,
  useMonthlyTotals,
} from '#/hooks/use-month-params'
import { ErrorAlert } from '#/components/error-alert'
import { SummaryDashboard } from '#/components/expenses/summary-dashboard'

export const Route = createFileRoute('/expenses-tracker/summary')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: SummaryPage,
})

function SummaryPage() {
  const navigate = useNavigate()
  const { currentMonth, goPrevMonth, goNextMonth } = useMonthParams()
  const {
    data: expenses,
    isLoadingError,
    refetch,
  } = useQuery(expensesQueryOptions)
  const monthlyExpenses = useMonthlyExpenses(expenses, currentMonth)
  const { totalIncome, totalExpense, incomeBreakdown, expenseBreakdown } =
    useMonthlyTotals(monthlyExpenses)

  return (
    <div className="min-h-dvh bg-base-200">
      <div className="mx-auto max-w-lg px-4 py-6">
        <button
          onClick={() => navigate({ to: '/expenses-tracker' })}
          className="btn btn-ghost btn-sm mb-4 gap-2"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
          {isLoadingError ? (
            <ErrorAlert
              message="Couldn't load your transactions."
              onRetry={() => void refetch()}
            />
          ) : (
            <SummaryDashboard
              currentMonth={currentMonth}
              totalIncome={totalIncome}
              totalExpense={totalExpense}
              incomeBreakdown={incomeBreakdown}
              expenseBreakdown={expenseBreakdown}
              onPrevMonth={goPrevMonth}
              onNextMonth={goNextMonth}
              expenses={expenses}
            />
          )}
        </div>
      </div>
    </div>
  )
}
