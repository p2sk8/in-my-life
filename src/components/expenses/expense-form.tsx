import { useState } from 'react'
import { Minus, Plus, Calendar } from 'lucide-react'

import { dateToString } from './types'
import type { Expense, Tag, TransactionInput } from './types'
import { PocketNote, PocketPicker } from './pockets/pocket-picker'
import type { Pocket } from './pockets/types'
import { AnimatedDatePicker } from '#/components/shared/animated-date-picker'
import { Card } from '#/components/shared/card'
import { CategoryPicker } from '#/components/shared/category-picker'
import { TagPicker } from '#/components/tags/tag-picker'
import { useClickOutside } from '#/hooks/use-click-outside'

interface QuickTransactionProps {
  /** Call `onSaved` once stored, so a failed save keeps the form. */
  onAdd: (data: TransactionInput, onSaved: () => void) => void
  tags: Tag[]
  /** Without them, no pocket can be chosen. */
  pockets?: Pocket[] | null
  /** To show what is left in each pocket. */
  expenses?: Expense[]
  isPending: boolean
  errorMessage: string | null
  /** Off where the form is not the point of the page, so no keyboard pops up. */
  autoFocus?: boolean
  /** For half the width of a phone. */
  compact?: boolean
}

const SUBMIT =
  'btn h-12 min-w-0 gap-1 rounded-xl border-0 px-1 text-sm font-semibold shadow-none active:scale-95 disabled:opacity-50'

export function QuickTransaction({
  onAdd,
  tags,
  pockets,
  expenses = [],
  isPending,
  errorMessage,
  autoFocus = true,
  compact = false,
}: QuickTransactionProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')
  const [tagIds, setTagIds] = useState<number[]>([])
  const [pocketId, setPocketId] = useState<number | null>(null)
  // Null means today, worked out when saving, as the page can stay open overnight.
  const [date, setDate] = useState<Date | null>(null)
  const [dateOpen, setDateOpen] = useState(false)
  const dateRef = useClickOutside<HTMLDivElement>(() => setDateOpen(false))

  const pocket = pockets?.find(({ id }) => id === pocketId)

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
        // Income is never taken from a pocket.
        ...(pockets && {
          pocket_id: type === 'expense' ? (pocket?.id ?? null) : null,
        }),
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
        setPocketId(reset<number | null>(pocketId, null))
        setDate(reset<Date | null>(date, null))
      },
    )
  }

  return (
    <Card className="space-y-3">
      <div className="flex h-14 items-center rounded-xl bg-base-200 px-4 focus-within:outline-2 focus-within:outline-primary/40 md:h-16">
        <span className="text-2xl font-bold text-base-content/60 md:text-3xl">
          ฿
        </span>
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="h-full min-w-0 flex-1 [appearance:textfield] bg-transparent pr-6 text-center text-2xl font-bold tabular-nums outline-none placeholder:text-base-content/30 md:text-3xl [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          aria-label="Amount"
          autoFocus={autoFocus}
          inputMode="decimal"
          autoComplete="off"
        />
      </div>

      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        aria-label="Description"
        className="input h-10 w-full rounded-xl"
      />

      <div className="flex flex-wrap gap-2">
        <div ref={dateRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setDateOpen(!dateOpen)}
            className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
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

        {pockets && (
          <PocketPicker
            pockets={pockets}
            expenses={expenses}
            date={date ?? new Date()}
            selected={pocketId}
            onSelect={setPocketId}
          />
        )}

        <TagPicker tags={tags} selected={tagIds} onChange={setTagIds} />
      </div>

      {pocket && (
        <PocketNote
          pocket={pocket}
          expenses={expenses}
          date={date ?? new Date()}
        />
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => submit('income')}
          disabled={isPending}
          className={`${SUBMIT} tint-income/12 text-income hover:tint-income/20 punpun:bg-fill! punpun:text-white!`}
          aria-label="Add income"
        >
          {!compact && <Plus className="size-4" aria-hidden="true" />}
          Income
        </button>
        <button
          onClick={() => submit('expense')}
          disabled={isPending}
          className={`${SUBMIT} tint-spend/12 text-spend hover:tint-spend/20 punpun:border-2 punpun:border-primary punpun:bg-base-100! punpun:text-primary!`}
          aria-label="Add expense"
        >
          {!compact && <Minus className="size-4" aria-hidden="true" />}
          Expense
        </button>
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
    </Card>
  )
}
