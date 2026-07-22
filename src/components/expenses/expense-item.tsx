import { useState } from 'react'
import { Pencil, Trash2, Check, X } from 'lucide-react'
import { CATEGORIES, formatCurrency, formatDate } from './types'
import type { Expense } from './types'

interface ExpenseItemProps {
  expense: Expense
  isEditing: boolean
  onStartEdit: () => void
  onSave: (data: {
    amount: number
    description: string
    category: string
    date: string
  }) => void
  onCancelEdit: () => void
  onDelete: () => void
  isSaving: boolean
}

export function ExpenseItem({
  expense,
  isEditing,
  onStartEdit,
  onSave,
  onCancelEdit,
  onDelete,
  isSaving,
}: ExpenseItemProps) {
  if (isEditing) {
    return (
      <ExpenseEditForm
        expense={expense}
        onSave={onSave}
        onCancel={onCancelEdit}
        isSaving={isSaving}
      />
    )
  }

  return (
    <div className="rounded-xl bg-base-100 p-3 md:p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs text-base-content/40">
            <span>{formatDate(expense.date)}</span>
            <span className="badge badge-xs">{expense.category}</span>
          </div>
          <p className="mt-0.5 truncate text-sm md:text-base">
            {expense.description}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="text-sm md:text-base font-semibold">
            {formatCurrency(Number(expense.amount))}
          </span>
          <button
            onClick={onStartEdit}
            className="btn btn-ghost btn-xs btn-square transition-all duration-200 active:scale-90"
            aria-label="Edit"
          >
            <Pencil className="size-3.5" />
          </button>
          <button
            onClick={onDelete}
            className="btn btn-ghost btn-xs btn-square text-error transition-all duration-200 active:scale-90"
            aria-label="Delete"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

function ExpenseEditForm({
  expense,
  onSave,
  onCancel,
  isSaving,
}: {
  expense: Expense
  onSave: (data: {
    amount: number
    description: string
    category: string
    date: string
  }) => void
  onCancel: () => void
  isSaving: boolean
}) {
  const [amount, setAmount] = useState(String(expense.amount))
  const [description, setDescription] = useState(expense.description)
  const [category, setCategory] = useState(expense.category)
  const [date, setDate] = useState(expense.date)

  function handleSave() {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    if (!description.trim()) return
    onSave({ amount: amt, description: description.trim(), category, date })
  }

  return (
    <div className="rounded-xl bg-base-100 p-3 md:p-4 shadow-sm">
      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input input-bordered input-xs md:input-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="select select-bordered select-xs md:select-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input input-bordered input-xs md:input-sm w-full"
        />
        <div className="flex items-center justify-between">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input input-bordered input-xs md:input-sm max-w-36 flex-1"
          />
          <div className="flex gap-1">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="btn btn-ghost btn-xs btn-square text-success transition-all duration-200 active:scale-90"
              aria-label="Save"
            >
              {isSaving ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                <Check className="size-3.5" />
              )}
            </button>
            <button
              onClick={onCancel}
              className="btn btn-ghost btn-xs btn-square transition-all duration-200 active:scale-90"
              aria-label="Cancel"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
