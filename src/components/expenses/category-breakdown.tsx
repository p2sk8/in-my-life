import { motion } from 'framer-motion'

import { CATEGORY_ICONS, formatCurrency } from './types'
import type { CategoryBreakdownItem } from './types'

export function CategoryBreakdown({
  title,
  items,
  total,
}: {
  title: string
  items: CategoryBreakdownItem[]
  total: number
}) {
  if (items.length === 0) return null

  return (
    <div>
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-base-content/40">
        {title}
      </p>
      <CategoryList items={items} total={total} />
    </div>
  )
}

function CategoryList({
  items,
  total,
}: {
  items: CategoryBreakdownItem[]
  total: number
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const Icon = CATEGORY_ICONS[item.category] ?? CATEGORY_ICONS.Other
        const pct = total > 0 ? (item.amount / total) * 100 : 0
        return (
          <div key={item.category} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Icon className="size-4" style={{ color: item.color }} />
                <span className="text-base-content/80">{item.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-base-content">
                  {formatCurrency(item.amount)}
                </span>
                <span className="w-10 text-right text-base-content/40 tabular-nums">
                  {pct.toFixed(0)}%
                </span>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-base-200">
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                style={{ backgroundColor: item.color }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
