import { useState } from 'react'
import { Plus } from 'lucide-react'
import { CATEGORIES } from './types'

interface ExpenseFormProps {
  onAdd: (data: {
    amount: number
    description: string
    category: string
    date: string
  }) => void
  isPending: boolean
  isError: boolean
}

const today = new Date()
const todayStr = today.toISOString().split('T')[0]

export function ExpenseForm({ onAdd, isPending, isError }: ExpenseFormProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(todayStr)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    if (!description.trim()) return
    onAdd({ amount: amt, description: description.trim(), category, date })
    setAmount('')
    setDescription('')
    setCategory('Food')
    setDate(todayStr)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-base-100 p-4 md:p-6 shadow-sm"
    >
      <div className="space-y-3">
        <h3 className="text-sm md:text-base font-medium">Add Expense</h3>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input input-bordered input-sm md:input-md col-span-2 md:col-span-1 transition-all duration-200 focus:outline-2 focus:outline-offset-0"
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
          className="input input-bordered input-sm md:input-md w-full transition-all duration-200 focus:outline-2 focus:outline-offset-0"
          required
        />

        {isError && (
          <p className="text-xs text-error">
            Failed to add expense. Please try again.
          </p>
        )}

        <div className="flex items-center gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input input-bordered input-sm md:input-md flex-1"
          />
          <button
            type="submit"
            disabled={isPending}
            className="btn btn-primary btn-sm md:btn-md transition-all duration-200 active:scale-[0.97]"
          >
            {isPending ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <Plus className="size-4" />
            )}
            Add
          </button>
        </div>
      </div>
    </form>
  )
}
