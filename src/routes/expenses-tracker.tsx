import { createFileRoute } from '@tanstack/react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Pencil, Trash2, Check, X } from 'lucide-react'
import { requireAuth } from '../lib/auth'
import { supabase } from '../utils/supabase'

interface Expense {
  id: number
  user_id: string
  amount: number
  description: string
  category: string
  date: string
  created_at: string
}

const CATEGORIES = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Other'] as const

export const Route = createFileRoute('/expenses-tracker')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: ExpensesTracker,
})

function formatCurrency(amount: number) {
  return '\u0e3f' + amount.toFixed(2)
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function getMonthYear(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

const today = new Date()
const todayStr = today.toISOString().split('T')[0]

function ExpensesTracker() {
  const queryClient = useQueryClient()

  const [monthOffset, setMonthOffset] = useState(0)
  const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1)

  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(todayStr)

  const [editingId, setEditingId] = useState<number | null>(null)
  const [editAmount, setEditAmount] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [editDate, setEditDate] = useState('')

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
      return d.getMonth() === currentMonth.getMonth() && d.getFullYear() === currentMonth.getFullYear()
    }) ?? []

  const monthlyTotal = monthlyExpenses.reduce((sum, e) => sum + Number(e.amount), 0)

  const categoryTotals: Record<string, number> = {}
  for (const e of monthlyExpenses) {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount)
  }

  const addMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('expenses').insert({
        amount: parseFloat(amount),
        description: description.trim(),
        category,
        date,
      })
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      setAmount('')
      setDescription('')
      setCategory('Food')
      setDate(todayStr)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('expenses').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...data }: { id: number; amount: number; description: string; category: string; date: string }) => {
      const { error } = await supabase.from('expenses').update(data).eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      setEditingId(null)
    },
  })

  function startEdit(expense: Expense) {
    setEditingId(expense.id)
    setEditAmount(String(expense.amount))
    setEditDescription(expense.description)
    setEditCategory(expense.category)
    setEditDate(expense.date)
  }

  function cancelEdit() {
    setEditingId(null)
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    if (!description.trim()) return
    addMutation.mutate()
  }

  function handleDelete(id: number, desc: string) {
    if (window.confirm(`Delete "${desc}"?`)) {
      deleteMutation.mutate(id)
    }
  }

  function handleSaveEdit(id: number) {
    const amt = parseFloat(editAmount)
    if (isNaN(amt) || amt <= 0) return
    if (!editDescription.trim()) return
    updateMutation.mutate({
      id,
      amount: amt,
      description: editDescription.trim(),
      category: editCategory,
      date: editDate,
    })
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-8 space-y-6">
      {/* Month summary */}
      <div className="card bg-base-100 border border-base-200">
        <div className="card-body p-4 md:p-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setMonthOffset((m) => m - 1)}
              className="btn btn-ghost btn-sm btn-square"
              aria-label="Previous month"
            >
              <ChevronLeft className="size-4" />
            </button>
            <h2 className="text-base md:text-lg font-semibold">{getMonthYear(currentMonth)}</h2>
            <button
              onClick={() => setMonthOffset((m) => m + 1)}
              className="btn btn-ghost btn-sm btn-square"
              aria-label="Next month"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-2xl md:text-3xl font-bold">{formatCurrency(monthlyTotal)}</p>
          <p className="text-center text-xs text-base-content/50">total spent</p>

          {Object.keys(categoryTotals).length > 0 && (
            <div className="mt-4 space-y-1.5">
              {Object.entries(categoryTotals)
                .sort(([, a], [, b]) => b - a)
                .map(([cat, total]) => (
                  <div key={cat} className="flex items-center justify-between text-xs md:text-sm">
                    <span className="text-base-content/70">{cat}</span>
                    <span className="font-medium">{formatCurrency(total)}</span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Add form */}
      <form onSubmit={handleAdd} className="card bg-base-100 border border-base-200">
        <div className="card-body p-4 md:p-6 space-y-3">
          <h3 className="text-sm md:text-base font-semibold">Add Expense</h3>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input input-bordered input-sm md:input-md col-span-2 md:col-span-1"
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select select-bordered select-sm md:select-md col-span-2 md:col-span-1"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input input-bordered input-sm md:input-md"
            required
          />
          <div className="flex items-center gap-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input input-bordered input-sm md:input-md flex-1"
            />
            <button
              type="submit"
              disabled={addMutation.isPending}
              className="btn btn-primary btn-sm md:btn-md"
            >
              {addMutation.isPending ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <Plus className="size-4" />
              )}
              Add
            </button>
          </div>
        </div>
      </form>

      {/* Expense list */}
      <div>
        <h3 className="mb-3 text-sm md:text-base font-semibold">Expenses</h3>
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-14 w-full" />
            ))}
          </div>
        ) : monthlyExpenses.length === 0 ? (
          <p className="py-8 text-center text-sm text-base-content/50">No expenses this month</p>
        ) : (
          <div className="space-y-2">
            {monthlyExpenses.map((expense) =>
              editingId === expense.id ? (
                <div key={expense.id} className="card border border-base-200 bg-base-100">
                  <div className="card-body space-y-2 p-3 md:p-4">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        step="0.01"
                        value={editAmount}
                        onChange={(e) => setEditAmount(e.target.value)}
                        className="input input-bordered input-xs md:input-sm"
                      />
                      <select
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        className="select select-bordered select-xs md:select-sm"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="input input-bordered input-xs md:input-sm"
                    />
                    <div className="flex items-center justify-between">
                      <input
                        type="date"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="input input-bordered input-xs md:input-sm max-w-36 flex-1"
                      />
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleSaveEdit(expense.id)}
                          className="btn btn-ghost btn-xs btn-square text-success"
                          aria-label="Save"
                        >
                          <Check className="size-3.5" />
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="btn btn-ghost btn-xs btn-square"
                          aria-label="Cancel"
                        >
                          <X className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={expense.id} className="card border border-base-200 bg-base-100">
                  <div className="card-body p-3 md:p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs text-base-content/50">
                          <span>{formatDate(expense.date)}</span>
                          <span className="badge badge-xs">{expense.category}</span>
                        </div>
                        <p className="mt-0.5 truncate text-sm md:text-base">{expense.description}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <span className="text-sm md:text-base font-semibold">
                          {formatCurrency(Number(expense.amount))}
                        </span>
                        <button
                          onClick={() => startEdit(expense)}
                          className="btn btn-ghost btn-xs btn-square"
                          aria-label="Edit"
                        >
                          <Pencil className="size-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(expense.id, expense.description)}
                          className="btn btn-ghost btn-xs btn-square text-error"
                          aria-label="Delete"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  )
}
