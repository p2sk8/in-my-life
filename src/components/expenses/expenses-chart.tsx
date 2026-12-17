import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { buildDailySpending } from './chart-data'
import { ChartLegend } from './chart-legend'
import { CATEGORY_COLORS, formatCurrency } from './types'
import type { Expense } from './types'

const Y_AXIS_WIDTH = 44

interface ExpensesChartProps {
  expenses: Expense[]
  currentMonth: Date
}

export function ExpensesChart({ expenses, currentMonth }: ExpensesChartProps) {
  const { data, categories, daysInMonth } = useMemo(
    () => buildDailySpending(expenses, currentMonth),
    [expenses, currentMonth],
  )

  const [hiddenKeys, setHiddenKeys] = useState<Set<string>>(new Set())

  function toggleKey(dataKey: string) {
    setHiddenKeys((prev) => {
      const next = new Set(prev)
      if (next.has(dataKey)) {
        next.delete(dataKey)
      } else {
        next.add(dataKey)
      }
      return next
    })
  }

  if (data.length === 0 || categories.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-base-content/40">
        No data for this month
      </div>
    )
  }

  return (
    <div className="w-full">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-base-content/40">
        Daily Expenses
      </h3>
      <ChartLegend
        categories={categories}
        hiddenKeys={hiddenKeys}
        onToggle={toggleKey}
      />
      <div className="h-64 w-full select-none">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
            barCategoryGap="2%"
            barGap={0}
          >
            <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 12 }}
              className="text-base-content/60"
              tickLine={false}
              axisLine={false}
              minTickGap={1}
              domain={[1, daysInMonth]}
              type="number"
              allowDataOverflow
            />
            <YAxis
              tick={{ fontSize: 12 }}
              className="text-base-content/60"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) =>
                `฿${Intl.NumberFormat('en-US', { notation: 'compact' }).format(v)}`
              }
              width={Y_AXIS_WIDTH}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-base-100)',
                border: '1px solid var(--color-base-300)',
                borderRadius: 'var(--radius-box, 0.5rem)',
                fontSize: '13px',
              }}
              formatter={(value, name) =>
                hiddenKeys.has(String(name))
                  ? null
                  : [
                      formatCurrency(Number(value)),
                      name === 'total' ? 'Total' : String(name),
                    ]
              }
              labelFormatter={(day) => `Day ${String(day)}`}
              cursor={{ fill: 'var(--color-base-300)', opacity: 0.5 }}
            />
            {categories.map((key) => {
              if (hiddenKeys.has(key)) return null
              return (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={CATEGORY_COLORS[key] || '#6B7280'}
                  radius={[0, 0, 0, 0]}
                  stackId="a"
                  animationBegin={0}
                  animationDuration={600}
                />
              )
            })}
            <Legend content={() => null} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
