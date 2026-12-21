import { useQuery } from '@tanstack/react-query'
import { Receipt } from 'lucide-react'
import { useMemo } from 'react'

import { WidgetCard } from './widget-card'
import type { WidgetProps } from './registry'
import { ErrorAlert } from '#/components/error-alert'
import { formatCurrency, getMonthYear } from '#/components/expenses/types'
import { useMonthlyExpenses, useMonthlyTotals } from '#/hooks/use-month-params'
import { expensesQueryOptions } from '#/queries/expenses'

export function MonthSummaryWidget({ columns }: WidgetProps) {
  const {
    data: expenses,
    isPending,
    isLoadingError,
    refetch,
  } = useQuery(expensesQueryOptions)
  const month = useMemo(() => new Date(), [])
  const monthly = useMonthlyExpenses(expenses, month)
  const { total, totalIncome, totalExpense, expenseBreakdown } =
    useMonthlyTotals(monthly)

  return (
    <WidgetCard title="This month" icon={Receipt} to="/expenses-tracker">
      {isPending ? (
        <div className="skeleton h-full rounded-xl" />
      ) : isLoadingError ? (
        <ErrorAlert
          message="Couldn't load your transactions."
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="flex h-full flex-col gap-2">
          <div className="min-w-0">
            <p className="truncate text-2xl font-bold tabular-nums">
              {formatCurrency(total)}
            </p>
            <p className="text-xs text-base-content/60">
              {getMonthYear(month)}
            </p>
          </div>
          {
            <div className="flex flex-wrap items-center justify-between gap-x-2 border-t border-base-200 pt-2 text-sm">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-success" />
                <span className="font-medium text-success">
                  {formatCurrency(totalIncome)}
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-error" />
                <span className="font-medium text-error">
                  {formatCurrency(totalExpense)}
                </span>
              </span>
            </div>
          }
          {columns === 2 && (
            <ul className="min-h-0 space-y-2 overflow-y-auto">
              {expenseBreakdown.slice(0, 5).map((item) => (
                <li key={item.category} className="text-xs">
                  <div className="flex justify-between">
                    <span>{item.category}</span>
                    <span className="tabular-nums text-base-content/60">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-base-200">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </WidgetCard>
  )
}
