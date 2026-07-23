import { useState, useRef, useEffect } from 'react'
import { Minus, Plus, ChevronDown, Calendar } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'

import { ALL_CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS } from './types'

function dateToString(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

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

export function QuickTransaction({
  onAdd,
  isPending,
  errorMessage,
}: QuickTransactionProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')
  const [date, setDate] = useState(new Date())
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

  function submit(type: 'income' | 'expense') {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    const desc = description.trim() || (type === 'expense' ? 'Expense' : 'Income')
    onAdd({
      amount: amt,
      type,
      description: desc,
      category,
      date: dateToString(date),
    })
    setAmount('')
    setDescription('')
    setCategory('Other')
    setDate(new Date())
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
        <div ref={dateRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setDateOpen(!dateOpen)}
            className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/50 gap-1 transition-all duration-200 active:scale-95"
          >
            <Calendar className="size-4" />
            {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </button>
          {dateOpen && (
            <div className="absolute left-0 z-20 mt-1">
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
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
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

      {errorMessage && (
        <p className="text-xs text-error">{errorMessage}</p>
      )}
    </div>
  )
}
