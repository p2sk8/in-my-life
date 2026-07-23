import { useState, useRef, useEffect } from 'react'
import { Pencil, Trash2, Check, X, ChevronDown } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'

import {
  ALL_CATEGORIES,
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  formatCurrency,
  formatDate,
} from './types'
import type { Expense } from './types'

function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function dateToString(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

interface TransactionCardProps {
  expense: Expense
  isEditing: boolean
  isSaving: boolean
  onStartEdit: () => void
  onSave: (data: {
    amount: number
    description: string
    category: string
    date: string
  }) => void
  onCancelEdit: () => void
  onDelete: () => void
}

export function TransactionCard({
  expense,
  isEditing,
  isSaving,
  onStartEdit,
  onSave,
  onCancelEdit,
  onDelete,
}: TransactionCardProps) {
  if (isEditing) {
    return (
      <TransactionEditForm
        expense={expense}
        onSave={onSave}
        onCancel={onCancelEdit}
        isSaving={isSaving}
      />
    )
  }

  const Icon = CATEGORY_ICONS[expense.category] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[expense.category] ?? CATEGORY_COLORS.Other
  const isIncome = expense.type === 'income'

  return (
    <div className="flex items-center gap-3 rounded-box bg-base-100 p-3 shadow-xs border border-base-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0">
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: color + '18' }}
      >
        <Icon className="size-5" style={{ color }} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-base-content truncate">
          {expense.description}
        </p>
        <p className="text-xs text-base-content/50">
          {expense.category} &middot; {formatDate(expense.date)}
        </p>
      </div>

      <div className="flex items-center gap-1">
        <span
          className={`text-sm font-bold ${
            isIncome ? 'text-success' : 'text-error'
          }`}
        >
          {isIncome ? '+' : '-'}
          {formatCurrency(Number(expense.amount))}
        </span>
        <button
          onClick={onStartEdit}
          className="btn btn-ghost btn-xs btn-square text-base-content/30 transition-all duration-200 active:scale-90"
          aria-label="Edit"
        >
          <Pencil className="size-3.5" />
        </button>
        <button
          onClick={onDelete}
          className="btn btn-ghost btn-xs btn-square text-base-content/30 hover:text-error transition-all duration-200 active:scale-90"
          aria-label="Delete"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  )
}

function TransactionEditForm({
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
  const [date, setDate] = useState(parseDate(expense.date))
  const [isOpen, setIsOpen] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const dateRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dateRef.current && !dateRef.current.contains(e.target as Node)) {
        setDateOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSave() {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    if (!description.trim()) return
    onSave({
      amount: amt,
      description: description.trim(),
      category,
      date: dateToString(date),
    })
  }

  return (
    <div className="rounded-box bg-base-100 p-3 shadow-xs border border-base-200">
      <div className="space-y-2">
        <div className="flex gap-2">
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input input-bordered input-sm flex-1"
          />
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
            >
              {category}
              <ChevronDown className="size-4" />
            </button>
            {isOpen && (
              <div className="absolute right-0 z-10 mt-1 w-40 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg flex flex-col max-h-48 overflow-y-auto">
                {ALL_CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.Other
                  const color = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other
                  return (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => {
                        setCategory(cat)
                        setIsOpen(false)
                      }}
                      className={`btn btn-ghost btn-xs justify-start text-left ${
                        category === cat ? 'bg-primary/10 text-primary' : ''
                      }`}
                    >
                      <Icon className="size-4 shrink-0" style={{ color }} />
                      {cat}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input input-bordered input-sm flex-1"
          />
          <div ref={dateRef} className="relative">
            <button
              type="button"
              onClick={() => setDateOpen(!dateOpen)}
              className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95 shrink-0"
            >
              {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </button>
            {dateOpen && (
              <div className="absolute right-0 z-20 mt-1">
                <DayPicker
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    if (d) setDate(d)
                    setDateOpen(false)
                  }}
                  className="react-day-picker rounded-xl border border-base-300 bg-base-100 p-3 shadow-lg!"
                  style={
                    {
                      '--rdp-accent-color': 'oklch(var(--p))',
                      '--rdp-background-color': 'oklch(var(--pc) / 0.1)',
                    } as React.CSSProperties
                  }
                />
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-1">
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
  )
}
