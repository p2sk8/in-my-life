import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ChevronRight, Repeat } from 'lucide-react'
import { useState } from 'react'

import { requireAuth } from '#/lib/auth'
import {
  expensesQueryOptions,
  useUpdateExpense,
  useDeleteExpense,
} from '#/queries/expenses'
import { pocketsQueryOptions } from '#/queries/pockets'
import { tagsQueryOptions } from '#/queries/tags'
import {
  useMonthParams,
  useMonthlyExpenses,
  useMonthlyTotals,
} from '#/hooks/use-month-params'
import { useAddExpense } from '#/hooks/use-add-expense'
import { useMediaQuery } from '#/hooks/use-media-query'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { Header } from '#/components/expenses/month-summary'
import { QuickTransaction } from '#/components/expenses/expense-form'
import { PocketsCard } from '#/components/expenses/pockets/pockets-card'
import { spentByPocket } from '#/components/expenses/pockets/types'
import { FilterBar } from '#/components/expenses/filter-bar'
import { SortMenu } from '#/components/expenses/sort-menu'
import { TransactionList } from '#/components/expenses/transaction-list'
import { filterExpenses, sortExpenses } from '#/components/expenses/sorting'
import type { SortKey } from '#/components/expenses/sorting'
import type { TransactionInput } from '#/components/expenses/types'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { CARD, Card } from '#/components/shared/card'
import { Page } from '#/components/shared/page'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { ExpensesChart } from '#/components/expenses/lazy-charts'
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
  const { names } = useAppNames()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<SortKey>('newest')

  const { currentMonth, goPrevMonth, goNextMonth } = useMonthParams()
  const {
    data: expenses,
    isLoading,
    isLoadingError,
    refetch,
  } = useQuery(expensesQueryOptions)
  const { data: tags } = useQuery(tagsQueryOptions)
  const { data: pockets } = useQuery(pocketsQueryOptions)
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

  const newExpense = useAddExpense()
  const updateExpense = useUpdateExpense()
  const deleteExpense = useDeleteExpense()
  const deletion = useDeleteConfirmation(deleteExpense.mutate)

  function handleUpdate(id: number, data: TransactionInput) {
    updateExpense.mutate(
      { id, ...data },
      {
        onSuccess: () =>
          setEditingId((current) => (current === id ? null : current)),
      },
    )
  }

  function startEdit(id: number) {
    updateExpense.reset()
    setEditingId(id)
  }

  return (
    <Page width="wide">
      <h1 className="sr-only">{names['expenses-tracker']}</h1>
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
        <ErrorAlert
          message={`Couldn't delete transaction: ${deletion.error}`}
          onDismiss={deletion.dismissError}
        />
      )}

      <div className="flex flex-col gap-4 md:flex-row md:gap-6">
        <aside className="hidden md:sticky md:top-20 md:block md:w-72 md:shrink-0 md:self-start">
          {/* Hidden on phones, so do not download or draw it there. */}
          {isDesktop && (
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
          )}
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <QuickTransaction
            onAdd={newExpense.add}
            tags={tags ?? []}
            pockets={pockets}
            expenses={expenses}
            isPending={newExpense.isPending}
            errorMessage={newExpense.errorMessage}
          />

          {pockets && expenses && (
            <PocketsCard
              pockets={pockets}
              expenses={expenses}
              spent={spentByPocket(monthlyExpenses, currentMonth)}
            />
          )}

          <Link
            to="/expenses-tracker/subscriptions"
            className={`${CARD} flex min-h-11 items-center gap-2 px-4 text-sm font-medium transition-colors duration-200 hover:bg-base-200`}
          >
            <Repeat className="size-4 text-primary" aria-hidden="true" />
            Subscriptions
            <ChevronRight
              className="ml-auto size-4 text-base-content/60"
              aria-hidden="true"
            />
          </Link>

          {isDesktop && (
            <Card>
              <ExpensesChart
                expenses={expenses ?? []}
                currentMonth={currentMonth}
              />
            </Card>
          )}

          <FilterBar
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onCategoryChange={setSelectedCategory}
            onSearchChange={setSearchQuery}
          />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="px-1 text-sm text-base-content/70">
                {visibleExpenses.length} transaction
                {visibleExpenses.length !== 1 ? 's' : ''}
              </p>
              <SortMenu value={sortBy} onChange={setSortBy} />
            </div>
            {isLoadingError ? (
              <ErrorAlert
                message="Couldn't load your transactions."
                onRetry={() => void refetch()}
              />
            ) : (
              <TransactionList
                expenses={visibleExpenses}
                tags={tags ?? []}
                pockets={pockets}
                allExpenses={expenses}
                isLoading={isLoading}
                isMonthEmpty={monthlyExpenses.length === 0}
                groupByDate={sortBy === 'newest' || sortBy === 'oldest'}
                editingId={editingId}
                isSaving={updateExpense.isPending}
                saveError={updateExpense.error?.message ?? null}
                onStartEdit={startEdit}
                onSave={handleUpdate}
                onCancelEdit={() => setEditingId(null)}
                onDelete={deletion.prompt}
              />
            )}
          </div>
        </div>
      </div>
    </Page>
  )
}
