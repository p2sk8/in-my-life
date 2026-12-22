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
import { Page } from '#/components/shared/page'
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
    <Page width="narrow">
      <button
        onClick={() => navigate({ to: '/expenses-tracker' })}
        className="btn btn-ghost btn-sm -ml-2 h-10 gap-2 rounded-xl text-base-content/70"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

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
    </Page>
  )
}
