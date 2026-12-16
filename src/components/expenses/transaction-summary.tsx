import { Pencil, Trash2 } from 'lucide-react'

import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  formatCurrency,
  formatDate,
  getSourceColor,
  getSourceIcon,
} from './types'
import type { Expense, Brand } from './types'

interface TransactionSummaryProps {
  expense: Expense
  brands: Brand[]
  onStartEdit: () => void
  onDelete: () => void
  showDate: boolean
}

export function TransactionSummary({
  expense,
  brands,
  onStartEdit,
  onDelete,
  showDate,
}: TransactionSummaryProps) {
  const Icon = CATEGORY_ICONS[expense.category] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[expense.category] ?? CATEGORY_COLORS.Other
  const isIncome = expense.type === 'income'
  const brandData = expense.brand_id
    ? brands.find((b) => b.id === expense.brand_id)
    : undefined
  const sourceName = expense.source ?? null
  const SourceIcon = sourceName ? getSourceIcon(sourceName) : null
  const sourceColor = sourceName ? getSourceColor(sourceName) : ''

  return (
    <div className="flex items-center gap-3 rounded-box bg-base-100 p-3 shadow-xs border border-base-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0">
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-lg overflow-hidden"
        style={
          brandData?.logo_url
            ? { backgroundColor: CATEGORY_COLORS.Other + '18' }
            : { backgroundColor: color + '18' }
        }
      >
        {brandData?.logo_url ? (
          <img
            src={brandData.logo_url}
            alt={brandData.name}
            className="size-full object-contain p-1.5"
          />
        ) : (
          <Icon className="size-5" style={{ color }} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-base-content truncate">
          {expense.description}
        </p>
        <p className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap text-xs text-base-content/50">
          {brandData && (
            <>
              <Icon className="size-3 shrink-0" style={{ color }} />
              <span className="hidden sm:inline">{brandData.name}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                &middot;
              </span>
            </>
          )}
          <span className="truncate">{expense.category}</span>
          {SourceIcon && sourceName && (
            <>
              <span aria-hidden="true">&middot;</span>
              <SourceIcon
                className="size-3 shrink-0"
                style={{ color: sourceColor }}
              />
              <span className="hidden sm:inline">{sourceName}</span>
            </>
          )}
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
