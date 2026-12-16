import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import { formatCurrency } from './types'
import type { CategoryBreakdownItem } from './types'

export function DonutChart({
  items,
  total,
  label,
  size,
}: {
  items: CategoryBreakdownItem[]
  total: number
  label: string
  size: number
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div
          className="relative rounded-full bg-base-200"
          style={{ width: size, height: size }}
        />
        <p className="text-sm text-base-content/40">{label}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <ResponsiveContainer width={size} height={size}>
          <PieChart>
            <Pie
              data={items}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={size * 0.3}
              outerRadius={size * 0.47}
              animationBegin={0}
              animationDuration={700}
              strokeWidth={0}
            >
              {items.map((item) => (
                <Cell key={item.category} fill={item.color} />
              ))}
            </Pie>
            <Tooltip
              wrapperStyle={{ zIndex: 9999 }}
              contentStyle={{
                backgroundColor: 'var(--color-base-100)',
                border: '1px solid var(--color-base-300)',
                borderRadius: 'var(--radius-box, 0.5rem)',
                fontSize: '13px',
              }}
              formatter={(value) => formatCurrency(Number(value))}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute flex size-20 items-center justify-center rounded-full">
          <span className="text-sm font-bold text-base-content">
            {formatCurrency(total)}
          </span>
        </div>
      </div>
      <p className="text-sm text-base-content/60">{label}</p>
    </div>
  )
}
