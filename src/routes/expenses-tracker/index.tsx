import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

import { requireAuth } from '#/lib/auth'
import {
  expensesQueryOptions,
  useCreateExpense,
  useUpdateExpense,
  useDeleteExpense,
} from '#/queries/expenses'
import { brandsQueryOptions } from '#/queries/brands'
import {
  useMonthParams,
  useMonthlyExpenses,
  useMonthlyTotals,
} from '#/hooks/use-month-params'
import { useMediaQuery } from '#/hooks/use-media-query'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { Header } from '#/components/expenses/month-summary'
import { QuickTransaction } from '#/components/expenses/expense-form'
import { FilterBar } from '#/components/expenses/filter-bar'
import { SortMenu } from '#/components/expenses/sort-menu'
import { TransactionList } from '#/components/expenses/transaction-list'
import { filterExpenses, sortExpenses } from '#/components/expenses/sorting'
import type { SortKey } from '#/components/expenses/sorting'
import type { TransactionInput } from '#/components/expenses/types'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { ExpensesChart } from '#/components/expenses/expenses-chart'
import { SummaryDashboard } from '#/components/expenses/summary-dashboard'
import { ErrorAlert } from '#/components/error-alert'

export const Route = createFileRoute('/expenses-tracker/')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: ExpensesTracker,
})

function ExpensesTracker() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<SortKey>('newest')

  const { currentMonth, goPrevMonth, goNextMonth } = useMonthParams()
  const { data: expenses, isLoading } = useQuery(expensesQueryOptions)
  const { data: brands } = useQuery(brandsQueryOptions)
  const sourceOptions = Array.from(
    new Set(
      (expenses ?? [])
        .map((e) => e.source)
        .filter((s): s is string => Boolean(s)),
    ),
  )
  const monthlyExpenses = useMonthlyExpenses(expenses, currentMonth)
  const {
    total: monthlyTotal,
    totalIncome,
    totalExpense,
    incomeBreakdown,
    expenseBreakdown,
  } = useMonthlyTotals(monthlyExpenses)
  const visibleExpenses = sortExpenses(
    filterExpenses(monthlyExpenses, selectedCategory, searchQuery),
    sortBy,
  )

  const createExpense = useCreateExpense()
  const updateExpense = useUpdateExpense()
  const deleteExpense = useDeleteExpense()
  const deletion = useDeleteConfirmation(deleteExpense.mutate)

  const [addError, setAddError] = useState<string | null>(null)
  useEffect(() => {
    if (createExpense.isError) {
      setAddError(createExpense.error.message)
      const timer = setTimeout(() => setAddError(null), 5000)
      return () => clearTimeout(timer)
    }
  }, [createExpense.isError, createExpense.error])

  function handleUpdate(id: number, data: TransactionInput) {
    updateExpense.mutate(
      { id, ...data },
      { onSuccess: () => setEditingId(null) },
    )
  }

  return (
    <div className="min-h-dvh bg-base-200">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <ConfirmDeleteDialog
          dialogRef={deletion.dialogRef}
          itemName={deletion.pendingName}
          itemLabel="transaction"
          isPending={deleteExpense.isPending}
          onConfirm={deletion.confirm}
          onCancel={deletion.cancel}
        />

        <Header
          currentMonth={currentMonth}
          monthlyTotal={monthlyTotal}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          onPrevMonth={goPrevMonth}
          onNextMonth={goNextMonth}
          onOpenSummary={() => navigate({ to: '/expenses-tracker/summary' })}
        />

        {deletion.error && (
          <div className="mt-4">
            <ErrorAlert
              message={`Couldn't delete transaction: ${deletion.error}`}
              onDismiss={deletion.dismissError}
            />
          </div>
        )}

        <div className="mt-4 flex flex-col gap-6 md:flex-row">
          <aside className="hidden md:sticky md:top-6 md:block md:w-72 md:shrink-0 md:self-start">
            <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
              <SummaryDashboard
                currentMonth={currentMonth}
                totalIncome={totalIncome}
                totalExpense={totalExpense}
                incomeBreakdown={incomeBreakdown}
                expenseBreakdown={expenseBreakdown}
                onPrevMonth={goPrevMonth}
                onNextMonth={goNextMonth}
                isSidebar
              />
            </div>
          </aside>

          <div className="flex-1 space-y-4">
            <QuickTransaction
              onAdd={(data) => createExpense.mutate(data)}
              brands={brands ?? []}
              sources={sourceOptions}
              isPending={createExpense.isPending}
              errorMessage={addError}
            />

            {isDesktop && (
              <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
                <ExpensesChart
                  expenses={expenses ?? []}
                  currentMonth={currentMonth}
                />
              </div>
            )}

            <FilterBar
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              onCategoryChange={setSelectedCategory}
              onSearchChange={setSearchQuery}
            />

            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium text-base-content/60">
                  {visibleExpenses.length} transaction
                  {visibleExpenses.length !== 1 ? 's' : ''}
                </p>
                <SortMenu value={sortBy} onChange={setSortBy} />
              </div>
              <TransactionList
                expenses={visibleExpenses}
                brands={brands ?? []}
                sources={sourceOptions}
                isLoading={isLoading}
                isMonthEmpty={monthlyExpenses.length === 0}
                groupByDate={sortBy === 'newest' || sortBy === 'oldest'}
                editingId={editingId}
                isSaving={updateExpense.isPending}
                onStartEdit={setEditingId}
                onSave={handleUpdate}
                onCancelEdit={() => setEditingId(null)}
                onDelete={deletion.prompt}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
