import { createFileRoute, Outlet, useMatch, useNavigate } from '@tanstack/react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { ArrowDownUp, Receipt } from 'lucide-react'

import { requireAuth } from '#/lib/auth'
import { supabase } from '#/utils/supabase'
import { Header } from '#/components/expenses/month-summary'
import { QuickTransaction } from '#/components/expenses/expense-form'
import { TransactionCard } from '#/components/expenses/expense-item'
import { FilterBar } from '#/components/expenses/filter-bar'
import { DeleteDialog } from '#/components/expenses/delete-dialog'
import { SummaryDashboard } from '#/components/expenses/summary-dashboard'
import { computeCategoryBreakdown } from '#/components/expenses/types'
import type { Expense } from '#/components/expenses/types'

export const Route = createFileRoute('/expenses-tracker/')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: ExpensesTracker,
})

const today = new Date()

function ExpensesTracker() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const deleteDialogRef = useRef<HTMLDialogElement>(null)
  const [pendingDelete, setPendingDelete] = useState<{
    id: number
    desc: string
  } | null>(null)
  const [monthOffset, setMonthOffset] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState('newest')
  const [showSort, setShowSort] = useState(false)
  const sortRef = useRef<HTMLDivElement>(null)

  const currentMonth = new Date(
    today.getFullYear(),
    today.getMonth() + monthOffset,
    1,
  )

  const { data: expenses, isLoading } = useQuery({
    queryKey: ['expenses'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('date', { ascending: false })
        .order('created_at', { ascending: false })
      if (error) throw error
      return data as Expense[]
    },
  })

  const monthlyExpenses =
    expenses?.filter((e) => {
      const d = new Date(e.date)
      return (
        d.getMonth() === currentMonth.getMonth() &&
        d.getFullYear() === currentMonth.getFullYear()
      )
    }) ?? []

  const monthlyTotal = monthlyExpenses.reduce((sum, e) => {
    return e.type === 'income' ? sum + Number(e.amount) : sum - Number(e.amount)
  }, 0)

  const totalIncome = monthlyExpenses
    .filter((e) => e.type === 'income')
    .reduce((sum, e) => sum + Number(e.amount), 0)

  const totalExpense = monthlyExpenses
    .filter((e) => e.type === 'expense')
    .reduce((sum, e) => sum + Number(e.amount), 0)

  const incomeBreakdown = computeCategoryBreakdown(monthlyExpenses, 'income')
  const expenseBreakdown = computeCategoryBreakdown(monthlyExpenses, 'expense')

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setShowSort(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'highest', label: 'Highest' },
    { value: 'lowest', label: 'Lowest' },
    { value: 'income', label: 'Income first' },
    { value: 'expense', label: 'Expense first' },
    { value: 'category', label: 'Category A-Z' },
  ]

  const filtered = monthlyExpenses.filter((e) => {
    if (selectedCategory && e.category !== selectedCategory) return false
    if (
      searchQuery &&
      !e.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false
    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case 'highest':
        return Number(b.amount) - Number(a.amount)
      case 'lowest':
        return Number(a.amount) - Number(b.amount)
      case 'income':
        return a.type === 'income' ? -1 : 1
      case 'expense':
        return a.type === 'expense' ? -1 : 1
      case 'category':
        return a.category.localeCompare(b.category)
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  const addMutation = useMutation({
    mutationFn: async (data: {
      amount: number
      type: 'income' | 'expense'
      description: string
      category: string
      date: string
    }) => {
      const { error } = await supabase.from('expenses').insert(data)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
    onError: (err) => console.error('Add transaction error:', err),
  })

  const [addError, setAddError] = useState<string | null>(null)
  useEffect(() => {
    if (addMutation.isError) {
      setAddError(addMutation.error.message)
      const timer = setTimeout(() => setAddError(null), 5000)
      return () => clearTimeout(timer)
    }
  }, [addMutation.isError, addMutation.error])

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('expenses').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      ...data
    }: {
      id: number
      amount: number
      description: string
      category: string
      date: string
    }) => {
      const { error } = await supabase
        .from('expenses')
        .update(data)
        .eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      setEditingId(null)
    },
  })

  function handlePromptDelete(id: number, desc: string) {
    setPendingDelete({ id, desc })
    deleteDialogRef.current?.showModal()
  }

  function handleConfirmDelete() {
    if (pendingDelete) {
      deleteMutation.mutate(pendingDelete.id)
    }
    setPendingDelete(null)
    deleteDialogRef.current?.close()
  }

  function handleCancelDelete() {
    setPendingDelete(null)
    deleteDialogRef.current?.close()
  }

  const isSummaryRoute = useMatch({
    from: '/expenses-tracker/summary',
    shouldThrow: false,
  })

  function handleOpenSummary() {
    navigate({ to: '/expenses-tracker/summary' })
  }

  const mainContent = (
    <>
      <QuickTransaction
        onAdd={(data) => addMutation.mutate(data)}
        isPending={addMutation.isPending}
        errorMessage={addError}
      />

      <FilterBar
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onCategoryChange={setSelectedCategory}
        onSearchChange={setSearchQuery}
      />

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-medium text-base-content/40">
            {sorted.length} transaction{sorted.length !== 1 ? 's' : ''}
          </p>
          <div ref={sortRef} className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="btn btn-ghost btn-xs gap-1 text-base-content/40"
            >
              <ArrowDownUp className="size-3.5" />
              {sortOptions.find((o) => o.value === sortBy)?.label}
            </button>
            {showSort && (
              <div className="absolute right-0 z-10 mt-1 w-32 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg">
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
              </div>
            )}
          </div>
        </div>
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-16 w-full rounded-box" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-12 text-center">
            <Receipt className="size-8 text-base-content/20" />
            <p className="text-sm text-base-content/40">
              {monthlyExpenses.length === 0
                ? 'No transactions this month'
                : 'No matching transactions'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {sorted.map((expense) => (
              <TransactionCard
                key={expense.id}
                expense={expense}
                isEditing={editingId === expense.id}
                isSaving={updateMutation.isPending}
                onStartEdit={() => setEditingId(expense.id)}
                onSave={(data) =>
                  updateMutation.mutate({ id: expense.id, ...data })
                }
                onCancelEdit={() => setEditingId(null)}
                onDelete={() =>
                  handlePromptDelete(expense.id, expense.description)
                }
              />
            ))}
          </div>
        )}
      </div>
    </>
  )

  if (isSummaryRoute) {
    return (
      <div className="min-h-dvh bg-base-200">
        <Outlet />
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-base-200">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <DeleteDialog
          dialogRef={deleteDialogRef}
          pendingDescription={pendingDelete?.desc ?? null}
          isPending={deleteMutation.isPending}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />

        <Header
          currentMonth={currentMonth}
          monthlyTotal={monthlyTotal}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          onPrevMonth={() => setMonthOffset((m) => m - 1)}
          onNextMonth={() => setMonthOffset((m) => m + 1)}
          onOpenSummary={handleOpenSummary}
        />

        <div className="mt-4 flex flex-col gap-6 md:flex-row">
          <aside className="hidden md:sticky md:top-6 md:block md:w-72 md:shrink-0 md:self-start">
            <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
              <SummaryDashboard
                currentMonth={currentMonth}
                totalIncome={totalIncome}
                totalExpense={totalExpense}
                incomeBreakdown={incomeBreakdown}
                expenseBreakdown={expenseBreakdown}
                onPrevMonth={() => setMonthOffset((m) => m - 1)}
                onNextMonth={() => setMonthOffset((m) => m + 1)}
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
