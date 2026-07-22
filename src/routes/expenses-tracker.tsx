import { createFileRoute } from '@tanstack/react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { Receipt } from 'lucide-react'

import { requireAuth } from '../lib/auth'
import { supabase } from '../utils/supabase'
import { MonthSummary } from '../components/expenses/month-summary'
import { ExpenseForm } from '../components/expenses/expense-form'
import { ExpenseItem } from '../components/expenses/expense-item'
import { DeleteDialog } from '../components/expenses/delete-dialog'
import type { Expense } from '../components/expenses/types'

export const Route = createFileRoute('/expenses-tracker')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: ExpensesTracker,
})

const today = new Date()

function ExpensesTracker() {
  const queryClient = useQueryClient()
  const deleteDialogRef = useRef<HTMLDialogElement>(null)
  const [pendingDelete, setPendingDelete] = useState<{
    id: number
    desc: string
  } | null>(null)
  const [monthOffset, setMonthOffset] = useState(0)
  const [editingId, setEditingId] = useState<number | null>(null)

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

  const monthlyTotal = monthlyExpenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0,
  )

  const categoryTotals: Record<string, number> = {}
  for (const e of monthlyExpenses) {
    categoryTotals[e.category] =
      (categoryTotals[e.category] || 0) + Number(e.amount)
  }

  const addMutation = useMutation({
    mutationFn: async (data: {
      amount: number
      description: string
      category: string
      date: string
    }) => {
      const { error } = await supabase.from('expenses').insert(data)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })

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
  }

  function handleCancelDelete() {
    setPendingDelete(null)
    deleteDialogRef.current?.close()
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-8 space-y-6">
      <DeleteDialog
        dialogRef={deleteDialogRef}
        pendingDescription={pendingDelete?.desc ?? null}
        isPending={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      <MonthSummary
        currentMonth={currentMonth}
        monthlyTotal={monthlyTotal}
        categoryTotals={categoryTotals}
        onPrevMonth={() => setMonthOffset((m) => m - 1)}
        onNextMonth={() => setMonthOffset((m) => m + 1)}
      />

      <ExpenseForm
        onAdd={(data) => addMutation.mutate(data)}
        isPending={addMutation.isPending}
        isError={addMutation.isError}
      />

      <div>
        <h3 className="mb-3 text-sm md:text-base font-medium">Expenses</h3>
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : monthlyExpenses.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-12 text-center">
            <Receipt className="size-8 text-base-content/20" />
            <p className="text-sm text-base-content/40">
              No expenses this month
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {monthlyExpenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                isEditing={editingId === expense.id}
                isSaving={updateMutation.isPending}
                onStartEdit={() => {
                  setEditingId(expense.id)
                }}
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
    </div>
  )
}
