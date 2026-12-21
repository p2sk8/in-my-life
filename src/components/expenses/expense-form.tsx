import { useState } from 'react'
import { Minus, Plus, Calendar } from 'lucide-react'

import { dateToString } from './types'
import type { Tag, TransactionInput } from './types'
import { AnimatedDatePicker } from '#/components/shared/animated-date-picker'
import { CategoryPicker } from '#/components/shared/category-picker'
import { TagPicker } from '#/components/tags/tag-picker'
import { useClickOutside } from '#/hooks/use-click-outside'

interface QuickTransactionProps {
  /** Call `onSaved` once stored, so a failed save keeps the form. */
  onAdd: (data: TransactionInput, onSaved: () => void) => void
  tags: Tag[]
  isPending: boolean
  errorMessage: string | null
  /** Off where the form is not the point of the page, so no keyboard pops up. */
  autoFocus?: boolean
  /** Keep the date, category and tags in one wrapping row, as on wide screens. */
  inlinePickers?: boolean
  /** Put the buttons below the amount, where there is no room beside it. */
  stacked?: boolean
}

export function QuickTransaction({
  onAdd,
  tags,
  isPending,
  errorMessage,
  autoFocus = true,
  inlinePickers = false,
  stacked = false,
}: QuickTransactionProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')
  const [tagIds, setTagIds] = useState<number[]>([])
  // Null means today, worked out when saving, as the page can stay open overnight.
  const [date, setDate] = useState<Date | null>(null)
  const [dateOpen, setDateOpen] = useState(false)
  const dateRef = useClickOutside<HTMLDivElement>(() => setDateOpen(false))

  function submit(type: 'income' | 'expense') {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    const desc =
      description.trim() || (type === 'expense' ? 'Expense' : 'Income')
    onAdd(
      {
        amount: amt,
        type,
        description: desc,
        category,
        tag_ids: tagIds,
        date: dateToString(date ?? new Date()),
      },
      () => {
        // Keep anything changed while the save was running.
        const reset =
          <T,>(saved: T, empty: T) =>
          (current: T) =>
            current === saved ? empty : current
        setAmount(reset(amount, ''))
        setDescription(reset(description, ''))
        setCategory(reset(category, 'Other'))
        setTagIds(reset<number[]>(tagIds, []))
        setDate(reset<Date | null>(date, null))
      },
    )
  }

  return (
    <div className="rounded-2xl bg-base-100 p-5 shadow-xs border border-base-200 space-y-3">
      <div
        className={
          stacked
            ? 'grid grid-cols-2 justify-items-center gap-2'
            : 'flex items-center gap-2'
        }
      >
        <button
          onClick={() => submit('income')}
          disabled={isPending}
          className="btn btn-circle tint-success/10 text-success border-0 hover:tint-success/20 size-12 md:size-14 transition-all duration-200 active:scale-90 disabled:opacity-50"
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
          className={`${stacked ? 'order-first col-span-2 w-full' : 'flex-1'} min-w-0 input h-12 md:h-14 rounded-2xl bg-base-200 focus:outline-2 focus:outline-offset-0 focus:outline-primary/40 text-center text-2xl md:text-3xl font-bold text-base-content placeholder:text-base-content/20 p-0 border-0 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
          aria-label="Amount"
          autoFocus={autoFocus}
          inputMode="decimal"
          autoComplete="off"
        />

        <button
          onClick={() => submit('expense')}
          disabled={isPending}
          className="btn btn-circle tint-error/10 text-error border-0 hover:tint-error/20 size-12 md:size-14 transition-all duration-200 active:scale-90 disabled:opacity-50"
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

      <div
        className={
          inlinePickers
            ? 'flex flex-wrap gap-2'
            : 'grid grid-cols-2 gap-2 sm:flex sm:flex-wrap [&>div>button]:w-full [&>div>button]:justify-between sm:[&>div>button]:w-auto [&>div:first-child>button]:justify-start'
        }
      >
        <div ref={dateRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setDateOpen(!dateOpen)}
            className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/50 gap-1 transition-all duration-200 active:scale-95"
          >
            <Calendar className="size-4" aria-hidden="true" />
            {date
              ? date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })
              : 'Today'}
          </button>
          <AnimatedDatePicker
            date={date ?? new Date()}
            isOpen={dateOpen}
            onSelect={(d) =>
              setDate(dateToString(d) === dateToString(new Date()) ? null : d)
            }
            onClose={() => setDateOpen(false)}
          />
        </div>

        <CategoryPicker selected={category} onSelect={setCategory} />

        <TagPicker
          tags={tags}
          selected={tagIds}
          onChange={setTagIds}
          className={inlinePickers ? '' : 'col-span-2'}
        />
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
