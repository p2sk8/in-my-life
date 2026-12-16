import { useState, useRef } from 'react'
import { Minus, Plus, Calendar } from 'lucide-react'

import { dateToString } from './types'
import type { Brand, TransactionInput } from './types'
import { AnimatedDatePicker } from '#/components/shared/animated-date-picker'
import { CategoryPicker } from '#/components/shared/category-picker'
import { BrandSelector } from './brand-selector'
import { SourceField } from './source-field'
import { useClickOutside } from '#/hooks/use-click-outside'

interface QuickTransactionProps {
  onAdd: (data: TransactionInput) => void
  brands: Brand[]
  sources: string[]
  isPending: boolean
  errorMessage: string | null
}

export function QuickTransaction({
  onAdd,
  brands,
  sources,
  isPending,
  errorMessage,
}: QuickTransactionProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')
  const [brand, setBrand] = useState<number | null>(null)
  const [source, setSource] = useState('')
  const [date, setDate] = useState(new Date())
  const [brandOpen, setBrandOpen] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const brandDropdownRef = useClickOutside<HTMLDivElement>(() =>
    setBrandOpen(false),
  )
  const dateRef = useClickOutside<HTMLDivElement>(() => setDateOpen(false))
  const brandModalRef = useRef<HTMLDialogElement>(null)

  function submit(type: 'income' | 'expense') {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    const desc =
      description.trim() || (type === 'expense' ? 'Expense' : 'Income')
    onAdd({
      amount: amt,
      type,
      description: desc,
      category,
      brand_id: brand,
      source: source.trim() || null,
      date: dateToString(date),
    })
    setAmount('')
    setDescription('')
    setCategory('Other')
    setBrand(null)
    setSource('')
    setDate(new Date())
  }

  function handleBrandSelect(selected: Brand | null) {
    if (selected) {
      setBrand(selected.id)
      setCategory(selected.category)
    } else {
      setBrand(null)
    }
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
          className="min-w-0 flex-1 input h-12 md:h-14 rounded-2xl bg-base-200 focus:outline-2 focus:outline-offset-0 focus:outline-primary/40 text-center text-2xl md:text-3xl font-bold text-base-content placeholder:text-base-content/20 p-0 border-0 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          autoFocus
          inputMode="decimal"
          autoComplete="off"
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

      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="input input-bordered input-sm w-full"
      />

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap [&>div>button]:w-full [&>div>button]:justify-between sm:[&>div>button]:w-auto [&>div:first-child>button]:justify-start">
        <div ref={dateRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setDateOpen(!dateOpen)}
            className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/50 gap-1 transition-all duration-200 active:scale-95"
          >
            <Calendar className="size-4" aria-hidden="true" />
            {date.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            })}
          </button>
          <AnimatedDatePicker
            date={date}
            isOpen={dateOpen}
            onSelect={(d) => setDate(d)}
            onClose={() => setDateOpen(false)}
          />
        </div>

        <CategoryPicker selected={category} onSelect={setCategory} />

        <BrandSelector
          brands={brands}
          value={brand}
          onChange={handleBrandSelect}
          isOpen={brandOpen}
          onToggle={() => setBrandOpen(!brandOpen)}
          onClose={() => setBrandOpen(false)}
          dropdownRef={brandDropdownRef}
          dialogRef={brandModalRef}
        />

        <SourceField value={source} onChange={setSource} sources={sources} />
      </div>

      {errorMessage && (
        <div
          role="alert"
          key={errorMessage}
          className="alert alert-error py-2 text-sm animate-shake"
        >
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  )
}
