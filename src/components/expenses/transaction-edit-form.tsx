import { useState, useRef } from 'react'
import { Check, X } from 'lucide-react'

import { useClickOutside } from '#/hooks/use-click-outside'
import { dateToString, parseLocalDate } from './types'
import type { Expense, Brand, TransactionInput } from './types'
import { CategoryPicker } from '#/components/shared/category-picker'
import { AnimatedDatePicker } from '#/components/shared/animated-date-picker'
import { BrandSelector } from './brand-selector'
import { SourceField } from './source-field'

export function TransactionEditForm({
  expense,
  brands,
  sources,
  onSave,
  onCancel,
  isSaving,
}: {
  expense: Expense
  brands: Brand[]
  sources: string[]
  onSave: (data: TransactionInput) => void
  onCancel: () => void
  isSaving: boolean
}) {
  const [amount, setAmount] = useState(String(expense.amount))
  const [description, setDescription] = useState(expense.description)
  const [category, setCategory] = useState(expense.category)
  const [brand, setBrand] = useState<number | null>(expense.brand_id ?? null)
  const [source, setSource] = useState(expense.source ?? '')
  const [date, setDate] = useState(parseLocalDate(expense.date))
  const [type, setType] = useState(expense.type)
  const [brandOpen, setBrandOpen] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const brandDropdownRef = useClickOutside<HTMLDivElement>(() =>
    setBrandOpen(false),
  )
  const dateRef = useClickOutside<HTMLDivElement>(() => setDateOpen(false))
  const brandModalRef = useRef<HTMLDialogElement>(null)

  function handleSave() {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    if (!description.trim()) return
    onSave({
      amount: amt,
      type,
      description: description.trim(),
      category,
      brand_id: brand,
      source: source.trim() || null,
      date: dateToString(date),
    })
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
    <div className="rounded-box bg-base-100 p-3 shadow-xs border border-base-200">
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setType('income')}
              className={`btn btn-xs rounded-lg border-0 ${type === 'income' ? 'bg-success/15 text-success' : 'bg-base-200 text-base-content/40'}`}
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`btn btn-xs rounded-lg border-0 ${type === 'expense' ? 'bg-error/15 text-error' : 'bg-base-200 text-base-content/40'}`}
            >
              &minus;
            </button>
          </div>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input input-bordered input-sm flex-1 min-w-20"
            inputMode="decimal"
            autoComplete="off"
          />
          <CategoryPicker
            selected={category}
            onSelect={setCategory}
            showIcon={false}
          />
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
        <div className="flex gap-2">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input input-bordered input-sm flex-1"
            autoComplete="off"
          />
          <div ref={dateRef} className="relative">
            <button
              type="button"
              onClick={() => setDateOpen(!dateOpen)}
              className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95 shrink-0"
            >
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
              align="right"
            />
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
              <Check className="size-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            onClick={onCancel}
            className="btn btn-ghost btn-xs btn-square transition-all duration-200 active:scale-90"
            aria-label="Cancel"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
