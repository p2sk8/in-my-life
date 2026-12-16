import { Pencil, Trash2 } from 'lucide-react'

import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  formatCurrency,
  formatDate,
} from './types'
import type { Expense, Tag } from './types'
import { TagIcon } from '#/components/tags/tag-icon'

interface TransactionSummaryProps {
  expense: Expense
  tags: Tag[]
  onStartEdit: () => void
  onDelete: () => void
  showDate: boolean
}

export function TransactionSummary({
  expense,
  tags,
  onStartEdit,
  onDelete,
  showDate,
}: TransactionSummaryProps) {
  const Icon = CATEGORY_ICONS[expense.category] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[expense.category] ?? CATEGORY_COLORS.Other
  const isIncome = expense.type === 'income'
  const expenseTags = tags.filter((t) => expense.tag_ids.includes(t.id))
  const logoTag = expenseTags.find((t) => t.logo_url)

  return (
    <div className="flex items-center gap-3 rounded-box bg-base-100 p-3 shadow-xs border border-base-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0">
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-lg overflow-hidden"
        style={{
          backgroundColor: (logoTag ? CATEGORY_COLORS.Other : color) + '18',
        }}
      >
        {logoTag ? (
          <TagIcon tag={logoTag} className="size-full p-1.5" />
        ) : (
          <Icon className="size-5" style={{ color }} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-base-content truncate">
          {expense.description}
        </p>
        <p className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap text-xs text-base-content/50">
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
        </p>
      </div>

      <div className="flex shrink-0 items-center">
        <span
          className={`mr-1 text-sm font-bold tabular-nums ${
            isIncome ? 'text-success' : 'text-error'
          }`}
        >
          {isIncome ? '+' : '-'}
          {formatCurrency(Number(expense.amount))}
        </span>
        <button
          onClick={onStartEdit}
          className="btn btn-ghost btn-sm btn-square w-7 md:w-8 text-base-content/30 transition-all duration-200 active:scale-90"
          aria-label="Edit"
        >
          <Pencil className="size-3.5" />
        </button>
        <button
          onClick={onDelete}
          className="btn btn-ghost btn-sm btn-square w-7 md:w-8 text-base-content/30 hover:text-error transition-all duration-200 active:scale-90"
          aria-label="Delete"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
