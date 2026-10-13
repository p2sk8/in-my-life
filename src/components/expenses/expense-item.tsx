import { useState, useRef } from 'react'
import { Pencil, Trash2, Check, X } from 'lucide-react'

import { useClickOutside } from '#/hooks/use-click-outside'
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  dateToString,
  parseDate,
  formatCurrency,
  formatDate,
  getSourceColor,
  getSourceIcon,
} from './types'
import type { Expense, Brand } from './types'
import { EditableCard } from '#/components/shared/editable-card'
import { CategoryPicker } from '#/components/shared/category-picker'
import { AnimatedDatePicker } from '#/components/shared/animated-date-picker'
import { BrandSelector } from './brand-selector'
import { SourceField } from './source-field'

interface TransactionCardProps {
  expense: Expense
  brands: Brand[]
  sources: string[]
  isEditing: boolean
  isSaving: boolean
  onStartEdit: () => void
  onSave: (data: {
    amount: number
    type?: 'income' | 'expense'
    description: string
    category: string
    brand_id?: number | null
    source?: string | null
    date: string
  }) => void
  onCancelEdit: () => void
  onDelete: () => void
}

export function TransactionCard({
  expense,
  brands,
  sources,
  isEditing,
  isSaving,
  onStartEdit,
  onSave,
  onCancelEdit,
  onDelete,
}: TransactionCardProps) {
  const Icon = CATEGORY_ICONS[expense.category] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[expense.category] ?? CATEGORY_COLORS.Other
  const isIncome = expense.type === 'income'
  const brandData = expense.brand_id ? brands.find((b) => b.id === expense.brand_id) : undefined
  const sourceName = expense.source ?? null
  const SourceIcon = sourceName ? getSourceIcon(sourceName) : null
  const sourceColor = sourceName ? getSourceColor(sourceName) : ''

  const view = (
    <div className="flex items-center gap-3 rounded-box bg-base-100 p-3 shadow-xs border border-base-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0">
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-lg overflow-hidden"
        style={brandData?.logo_url ? { backgroundColor: CATEGORY_COLORS.Other + '18' } : { backgroundColor: color + '18' }}
      >
        {brandData?.logo_url ? (
          <img src={brandData.logo_url} alt={brandData.name} className="size-full object-contain p-1.5" />
        ) : (
          <Icon className="size-5" style={{ color }} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-base-content truncate">
          {expense.description}
        </p>
        <p className="text-xs text-base-content/50 flex items-center gap-1.5">
          {brandData && (
            <span className="flex items-center gap-1">
              <Icon className="size-3" style={{ color }} />
              <span className="hidden sm:inline">{brandData.name}</span>
              <span aria-hidden="true" className="hidden sm:inline">&middot;</span>
            </span>
          )}
          <span>{expense.category}</span>
          <span aria-hidden="true">&middot;</span>
          {SourceIcon && sourceName && (
            <span className="flex items-center gap-1">
              <SourceIcon className="size-3" style={{ color: sourceColor }} />
              <span className="hidden sm:inline">{sourceName}</span>
              <span aria-hidden="true" className="hidden sm:inline">&middot;</span>
            </span>
          )}
          <span>{formatDate(expense.date)}</span>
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

  const edit = (
    <TransactionEditForm
      expense={expense}
      brands={brands}
      sources={sources}
      onSave={onSave}
      onCancel={onCancelEdit}
      isSaving={isSaving}
    />
  )

  return <EditableCard isEditing={isEditing} view={view} edit={edit} />
}

function TransactionEditForm({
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
  onSave: (data: {
    amount: number
    type?: 'income' | 'expense'
    description: string
    category: string
    brand_id?: number | null
    source?: string | null
    date: string
  }) => void
  onCancel: () => void
  isSaving: boolean
}) {
  const [amount, setAmount] = useState(String(expense.amount))
  const [description, setDescription] = useState(expense.description)
  const [category, setCategory] = useState(expense.category)
  const [brand, setBrand] = useState<number | null>(expense.brand_id ?? null)
  const [source, setSource] = useState(expense.source ?? '')
  const [date, setDate] = useState(parseDate(expense.date))
  const [type, setType] = useState(expense.type)
  const [brandOpen, setBrandOpen] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const brandDropdownRef = useClickOutside<HTMLDivElement>(() => setBrandOpen(false))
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
          <SourceField
            value={source}
            onChange={setSource}
            sources={sources}
          />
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
              {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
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
