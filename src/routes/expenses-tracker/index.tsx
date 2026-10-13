import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { ArrowDownUp, Receipt } from 'lucide-react'
import { formatCurrency, parseLocalDate } from '#/components/expenses/types'
import type { Expense } from '#/components/expenses/types'
import { AnimatePresence, motion } from 'framer-motion'

import { requireAuth } from '#/lib/auth'
import { expensesQueryOptions, useCreateExpense, useUpdateExpense, useDeleteExpense } from '#/queries/expenses'
import { brandsQueryOptions } from '#/queries/brands'
import { useMonthParams, useMonthlyExpenses, useMonthlyTotals } from '#/hooks/use-month-params'
import { useMediaQuery } from '#/hooks/use-media-query'
import { useClickOutside } from '#/hooks/use-click-outside'
import { Header } from '#/components/expenses/month-summary'
import { QuickTransaction } from '#/components/expenses/expense-form'
import { TransactionCard } from '#/components/expenses/expense-item'
import { FilterBar } from '#/components/expenses/filter-bar'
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

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'highest', label: 'Highest' },
  { value: 'lowest', label: 'Lowest' },
  { value: 'income', label: 'Income first' },
  { value: 'expense', label: 'Expense first' },
  { value: 'category', label: 'Category A-Z' },
] as const

function ExpensesTracker() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const deleteDialogRef = useRef<HTMLDialogElement>(null)
  const [pendingDelete, setPendingDelete] = useState<{
    id: number
    desc: string
  } | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState('newest')
  const [showSort, setShowSort] = useState(false)
  const sortRef = useClickOutside<HTMLDivElement>(() => setShowSort(false), showSort)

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
  const { total: monthlyTotal, totalIncome, totalExpense, incomeBreakdown, expenseBreakdown } =
    useMonthlyTotals(monthlyExpenses)

  const createExpense = useCreateExpense()
  const updateExpense = useUpdateExpense()
  const deleteExpense = useDeleteExpense()

  const [addError, setAddError] = useState<string | null>(null)
  useEffect(() => {
    if (createExpense.isError) {
      setAddError(createExpense.error.message)
      const timer = setTimeout(() => setAddError(null), 5000)
      return () => clearTimeout(timer)
    }
  }, [createExpense.isError, createExpense.error])

  const filtered = monthlyExpenses.filter((e) => {
    if (selectedCategory && e.category !== selectedCategory) return false
    if (searchQuery && !e.description.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const byNewest = (a: Expense, b: Expense) =>
    b.date.localeCompare(a.date) || b.created_at.localeCompare(a.created_at)

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'oldest':
        return -byNewest(a, b)
      case 'highest':
        return Number(b.amount) - Number(a.amount) || byNewest(a, b)
      case 'lowest':
        return Number(a.amount) - Number(b.amount) || byNewest(a, b)
      case 'income':
      case 'expense':
        return (
          (a.type === sortBy ? 0 : 1) - (b.type === sortBy ? 0 : 1) ||
          byNewest(a, b)
        )
      case 'category':
        return a.category.localeCompare(b.category) || byNewest(a, b)
      default:
        return byNewest(a, b)
    }
  })

  const isDateSort = sortBy === 'newest' || sortBy === 'oldest'

  const groupedByDay = (() => {
    if (!isDateSort) return null
    const groups = new Map<string, typeof sorted>()
    for (const exp of sorted) {
      const existing = groups.get(exp.date)
      if (existing) existing.push(exp)
      else groups.set(exp.date, [exp])
    }
    return groups
  })()

  function handlePromptDelete(id: number, desc: string) {
    setPendingDelete({ id, desc })
    deleteDialogRef.current?.showModal()
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return
    deleteExpense.mutate(pendingDelete.id, {
      onSuccess: () => {
        setPendingDelete(null)
        setDeleteError(null)
        deleteDialogRef.current?.close()
      },
      onError: (err) => {
        setDeleteError(err.message)
        setPendingDelete(null)
        deleteDialogRef.current?.close()
      },
    })
  }

  function handleCancelDelete() {
    setPendingDelete(null)
    deleteDialogRef.current?.close()
  }

  function handleUpdateAndClose(id: number, data: { amount: number; type?: 'income' | 'expense'; description: string; category: string; date: string }) {
    updateExpense.mutate(
      { id, ...data },
      { onSuccess: () => setEditingId(null) },
    )
  }

  function handleOpenSummary() {
    navigate({ to: '/expenses-tracker/summary' })
  }

  const mainContent = (
    <>
      <QuickTransaction
        onAdd={(data) => createExpense.mutate(data)}
        brands={brands ?? []}
        sources={sourceOptions}
        isPending={createExpense.isPending}
        errorMessage={addError}
      />

      {isDesktop && (
        <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
          <ExpensesChart expenses={expenses ?? []} currentMonth={currentMonth} />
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
            {sorted.length} transaction{sorted.length !== 1 ? 's' : ''}
          </p>
          <div ref={sortRef} className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="btn btn-ghost btn-xs gap-1 text-base-content/60"
              aria-haspopup="menu"
              aria-expanded={showSort}
            >
              <ArrowDownUp className="size-3.5" />
              {sortOptions.find((o) => o.value === sortBy)?.label}
            </button>
            <AnimatePresence>
              {showSort && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="absolute right-0 z-10 mt-1 w-32 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg origin-top-right"
                >
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setSortBy(opt.value)
                        setShowSort(false)
                      }}
                      className={`btn btn-ghost btn-xs w-full justify-start text-left ${
                        sortBy === opt.value ? 'bg-primary/10 text-primary' : ''
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
              >
                <div className="skeleton h-16 w-full rounded-box animate-pulse" />
              </motion.div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex flex-col items-center gap-2 py-12 text-center"
          >
            <Receipt className="size-8 text-base-content/20" />
            <p className="text-sm text-base-content/40">
              {monthlyExpenses.length === 0
                ? 'No transactions this month'
                : 'No matching transactions'}
            </p>
          </motion.div>
        ) : isDateSort && groupedByDay ? (
          <div className="space-y-4">
            {Array.from(groupedByDay.entries()).map(([date, dayExpenses]) => {
              const dayIncome = dayExpenses
                .filter((e) => e.type === 'income')
                .reduce((s, e) => s + Number(e.amount), 0)
              const dayExpense = dayExpenses
                .filter((e) => e.type === 'expense')
                .reduce((s, e) => s + Number(e.amount), 0)
              const dayNet = dayIncome - dayExpense
              return (
                <div key={date}>
                  <div className="mb-1.5 flex items-center justify-between border-b border-base-300 pb-1.5">
                    <span className="text-xs font-semibold text-base-content/70">
                      {parseLocalDate(date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <div className="flex items-center gap-2 text-xs">
                      {dayIncome > 0 && (
                        <span className="text-success">
                          +{formatCurrency(dayIncome)}
                        </span>
                      )}
                      {dayExpense > 0 && (
                        <span className="text-error">
                          -{formatCurrency(dayExpense)}
                        </span>
                      )}
                      {dayIncome > 0 && dayExpense > 0 && (
                        <span
                          className={
                            dayNet >= 0 ? 'text-base-content/50' : 'text-error'
                          }
                        >
                          {dayNet >= 0 ? '+' : ''}
                          {formatCurrency(dayNet)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <AnimatePresence mode="popLayout">
                      {dayExpenses.map((expense) => (
                        <TransactionCard
                          key={expense.id}
                          expense={expense}
                          brands={brands ?? []}
                          sources={sourceOptions}
                          isEditing={editingId === expense.id}
                          isSaving={updateExpense.isPending}
                          onStartEdit={() => setEditingId(expense.id)}
                          onSave={(data) =>
                            handleUpdateAndClose(expense.id, data)
                          }
                          onCancelEdit={() => setEditingId(null)}
                          onDelete={() =>
                            handlePromptDelete(
                              expense.id,
                              expense.description,
                            )
                          }
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {sorted.map((expense) => (
                <TransactionCard
                  key={expense.id}
                  expense={expense}
                  brands={brands ?? []}
                  sources={sourceOptions}
                  isEditing={editingId === expense.id}
                  isSaving={updateExpense.isPending}
                  onStartEdit={() => setEditingId(expense.id)}
                  onSave={(data) =>
                    handleUpdateAndClose(expense.id, data)
                  }
                  onCancelEdit={() => setEditingId(null)}
                  onDelete={() =>
                    handlePromptDelete(expense.id, expense.description)
                  }
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </>
  )

  return (
    <div className="min-h-dvh bg-base-200">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <ConfirmDeleteDialog
          dialogRef={deleteDialogRef}
          itemName={pendingDelete?.desc ?? null}
          itemLabel="transaction"
          isPending={deleteExpense.isPending}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />

        <Header
          currentMonth={currentMonth}
          monthlyTotal={monthlyTotal}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          onPrevMonth={goPrevMonth}
          onNextMonth={goNextMonth}
          onOpenSummary={handleOpenSummary}
        />

        {deleteError && (
          <div className="mt-4">
            <ErrorAlert
              message={`Couldn't delete transaction: ${deleteError}`}
              onDismiss={() => setDeleteError(null)}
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

          <div className="flex-1 space-y-4">{mainContent}</div>
        </div>
      </div>
    </div>
  )
}
