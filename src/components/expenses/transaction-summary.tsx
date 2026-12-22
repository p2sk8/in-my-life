import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  formatAmount,
  formatDate,
} from './types'
import type { Expense, Tag } from './types'
import { TagIcon } from '#/components/tags/tag-icon'

interface TransactionSummaryProps {
  expense: Expense
  tags: Tag[]
  onStartEdit: () => void
  showDate: boolean
}

/** One row of the list; tapping it opens the edit form. */
export function TransactionSummary({
  expense,
  tags,
  onStartEdit,
  showDate,
}: TransactionSummaryProps) {
  const Icon = CATEGORY_ICONS[expense.category] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[expense.category] ?? CATEGORY_COLORS.Other
  const isIncome = expense.type === 'income'
  const expenseTags = tags.filter((t) => expense.tag_ids.includes(t.id))
  const logoTag = expenseTags.find((t) => t.logo_url)

  return (
    <button
      type="button"
      onClick={onStartEdit}
      className="flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-left transition-colors duration-200 hover:bg-base-200 active:bg-base-200"
    >
      <span className="sr-only">Edit</span>
      <span
        className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl"
        style={{
          backgroundColor: `color-mix(in srgb, ${logoTag ? CATEGORY_COLORS.Other : color} 13%, var(--color-base-100))`,
        }}
      >
        {logoTag ? (
          <TagIcon tag={logoTag} className="size-full p-1.5" />
        ) : (
          <Icon className="size-5" style={{ color }} aria-hidden="true" />
        )}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">
          {expense.description}
        </span>
        <span className="flex items-center gap-1.5 overflow-hidden text-xs whitespace-nowrap text-base-content/65">
          {logoTag && <Icon className="size-3 shrink-0" style={{ color }} />}
          <span className="truncate">{expense.category}</span>
          {expenseTags.map((tag) => (
            <span key={tag.id} className="flex items-center gap-1">
              <span aria-hidden="true">&middot;</span>
              <TagIcon tag={tag} className="size-3 shrink-0" />
              <span className="sr-only sm:not-sr-only">{tag.name}</span>
            </span>
          ))}
          {showDate && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span>{formatDate(expense.date)}</span>
            </>
          )}
        </span>
      </span>

      <span
        className={`shrink-0 text-sm font-semibold tabular-nums ${
          isIncome ? 'text-income' : 'text-spend'
        }`}
      >
        {isIncome ? '+' : '-'}
        {formatAmount(Number(expense.amount))}
      </span>
    </button>
  )
}
