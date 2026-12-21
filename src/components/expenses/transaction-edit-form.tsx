import { useState } from 'react'
import { Check, X } from 'lucide-react'

import { useClickOutside } from '#/hooks/use-click-outside'
import { dateToString, parseLocalDate } from './types'
import type { Expense, Tag, TransactionInput } from './types'
import { CategoryPicker } from '#/components/shared/category-picker'
import { AnimatedDatePicker } from '#/components/shared/animated-date-picker'
import { TagPicker } from '#/components/tags/tag-picker'

export function TransactionEditForm({
  expense,
  tags,
  onSave,
  onCancel,
  isSaving,
  error,
}: {
  expense: Expense
  tags: Tag[]
  onSave: (data: TransactionInput) => void
  onCancel: () => void
  isSaving: boolean
  error?: string | null
}) {
  const [amount, setAmount] = useState(String(expense.amount))
  const [description, setDescription] = useState(expense.description)
  const [category, setCategory] = useState(expense.category)
  const [tagIds, setTagIds] = useState(expense.tag_ids)
  const [date, setDate] = useState(parseLocalDate(expense.date))
  const [type, setType] = useState(expense.type)
  const [dateOpen, setDateOpen] = useState(false)
  const dateRef = useClickOutside<HTMLDivElement>(() => setDateOpen(false))

  function handleSave() {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    if (!description.trim()) return
    onSave({
      amount: amt,
      type,
      description: description.trim(),
      category,
      tag_ids: tagIds,
      date: dateToString(date),
    })
  }

  return (
    <div className="rounded-box bg-base-100 p-3 shadow-xs border border-base-200">
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setType('income')}
              className={`btn btn-xs rounded-lg border-0 ${type === 'income' ? 'tint-success/15 text-success' : 'bg-base-200 text-base-content/40'}`}
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`btn btn-xs rounded-lg border-0 ${type === 'expense' ? 'tint-error/15 text-error' : 'bg-base-200 text-base-content/40'}`}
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
          <TagPicker
            tags={tags}
            selected={tagIds}
            onChange={setTagIds}
            align="right"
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
        {error && (
          <p role="alert" className="text-sm text-error">
            Couldn&rsquo;t save transaction: {error}
          </p>
        )}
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
