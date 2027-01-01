import { useState } from 'react'

import { useClickOutside } from '#/hooks/use-click-outside'
import { dateToString, parseLocalDate } from './types'
import type { Expense, Tag, TransactionInput } from './types'
import { PocketPicker } from './pockets/pocket-picker'
import type { Pocket } from './pockets/types'
import { CategoryPicker } from '#/components/shared/category-picker'
import { AnimatedDatePicker } from '#/components/shared/animated-date-picker'
import { EditActions } from '#/components/shared/edit-actions'
import { TagPicker } from '#/components/tags/tag-picker'

const TYPES = [
  {
    value: 'income',
    label: 'Income',
    sign: '+',
    active: 'tint-income/15 text-income',
  },
  {
    value: 'expense',
    label: 'Expense',
    sign: '\u2212',
    active: 'tint-spend/15 text-spend',
  },
] as const

export function TransactionEditForm({
  expense,
  tags,
  pockets,
  expenses = [],
  onSave,
  onCancel,
  onDelete,
  isSaving,
  error,
}: {
  expense: Expense
  tags: Tag[]
  pockets?: Pocket[] | null
  expenses?: Expense[]
  onSave: (data: TransactionInput) => void
  onCancel: () => void
  onDelete: () => void
  isSaving: boolean
  error?: string | null
}) {
  const [amount, setAmount] = useState(String(expense.amount))
  const [description, setDescription] = useState(expense.description)
  const [category, setCategory] = useState(expense.category)
  const [tagIds, setTagIds] = useState(expense.tag_ids)
  const [pocketId, setPocketId] = useState(expense.pocket_id ?? null)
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
      ...(pockets && { pocket_id: type === 'expense' ? pocketId : null }),
    })
  }

  return (
    <div className="p-3">
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <div
            role="group"
            aria-label="Type"
            className="flex shrink-0 items-center gap-1"
          >
            {TYPES.map(({ value, label, sign, active }) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={type === value}
                onClick={() => setType(value)}
                className={`btn btn-sm btn-square rounded-xl border-0 text-base shadow-none ${type === value ? active : 'bg-base-200 text-base-content/60'}`}
              >
                {sign}
              </button>
            ))}
          </div>
          <input
            type="number"
            aria-label="Amount"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input input-sm min-w-20 flex-1 rounded-xl"
            inputMode="decimal"
            autoComplete="off"
          />
          <CategoryPicker
            selected={category}
            onSelect={setCategory}
            showIcon={false}
          />
          {pockets && type === 'expense' && (
            <PocketPicker
              pockets={pockets}
              expenses={expenses}
              date={date}
              selected={pocketId}
              onSelect={setPocketId}
            />
          )}
          <TagPicker tags={tags} selected={tagIds} onChange={setTagIds} />
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            aria-label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input input-sm min-w-0 flex-1 rounded-xl"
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
          <p role="alert" className="text-sm text-danger">
            Couldn&rsquo;t save transaction: {error}
          </p>
        )}
        <EditActions
          onSave={handleSave}
          onCancel={onCancel}
          onDelete={onDelete}
          isSaving={isSaving}
        />
      </div>
    </div>
  )
}
