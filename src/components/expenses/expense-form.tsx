import { useState } from 'react'
import { Minus, Plus, ChevronDown } from 'lucide-react'
import { ALL_CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS } from './types'

interface QuickTransactionProps {
  onAdd: (data: {
    amount: number
    type: 'income' | 'expense'
    description: string
    category: string
    date: string
  }) => void
  isPending: boolean
  errorMessage: string | null
}

const todayStr = new Date().toISOString().split('T')[0]

export function QuickTransaction({
  onAdd,
  isPending,
  errorMessage,
}: QuickTransactionProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')

  function submit(type: 'income' | 'expense') {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    const desc = description.trim() || (type === 'expense' ? 'Expense' : 'Income')
    onAdd({ amount: amt, type, description: desc, category, date: todayStr })
    setAmount('')
    setDescription('')
    setCategory('Other')
  }

  return (
    <div className="rounded-2xl bg-base-100 p-5 shadow-xs border border-base-200 space-y-3">
      <div className="flex items-center gap-2">
        <button
          onClick={() => submit('income')}
          disabled={isPending}
          className="btn btn-circle bg-success/10 text-success border-0 hover:bg-success/20 size-12 md:size-14 transition-all duration-200 active:scale-90 disabled:opacity-50"
          aria-label="Add income"
        >
          <Plus className="size-5 md:size-6" />
        </button>

        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="input text-center text-2xl md:text-3xl font-bold text-base-content placeholder:text-base-content/20 p-0 border-0 bg-transparent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          autoFocus
        />

        <button
          onClick={() => submit('expense')}
          disabled={isPending}
          className="btn btn-circle bg-error/10 text-error border-0 hover:bg-error/20 size-12 md:size-14 transition-all duration-200 active:scale-90 disabled:opacity-50"
          aria-label="Add expense"
        >
          <Minus className="size-5 md:size-6" />
        </button>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input input-bordered input-sm flex-1"
        />
        <div className="dropdown dropdown-bottom dropdown-end">
          <label
            tabIndex={0}
            className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
          >
            {category}
            <ChevronDown className="size-4" />
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content menu z-10 mt-1 w-40 rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
          >
            {ALL_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.Other
              const color = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other
              return (
                <li key={cat}>
                  <button
                    onClick={() => setCategory(cat)}
                    className={`text-sm ${
                      category === cat
                        ? 'active bg-primary/10 text-primary'
                        : ''
                    }`}
                  >
                    <Icon className="size-4" style={{ color }} />
                    {cat}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {errorMessage && (
        <p className="text-xs text-error">{errorMessage}</p>
      )}
    </div>
  )
}
