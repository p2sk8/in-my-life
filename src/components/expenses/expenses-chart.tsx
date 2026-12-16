import { useMemo, useRef, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { CATEGORY_COLORS, parseLocalDate } from './types'
import type { Expense } from './types'

const CHART_MARGIN_LEFT = 44
const CHART_MARGIN_RIGHT = 8

interface ExpensesChartProps {
  expenses: Expense[]
  currentMonth: Date
}

type DayEntry = Record<string, number>

export function ExpensesChart({
  expenses,
  currentMonth,
}: ExpensesChartProps) {
  const chartResult = useMemo(() => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const totalDays = new Date(year, month + 1, 0).getDate()
    const dayTotals = new Map<number, Record<string, number>>()

    for (const e of expenses) {
      const d = parseLocalDate(e.date)
      if (e.type !== 'expense' || d.getMonth() !== month || d.getFullYear() !== year) continue

      const day = d.getDate()
      if (!dayTotals.has(day)) {
        dayTotals.set(day, {})
      }
      const entry = dayTotals.get(day)!
      const amount = Number(e.amount)
      entry[e.category] = (entry[e.category] || 0) + amount
      entry.total = (entry.total || 0) + amount
    }

    const cats = Array.from(
      new Set(expenses
        .filter((e) => {
          const d = parseLocalDate(e.date)
          return e.type === 'expense' && d.getMonth() === month && d.getFullYear() === year
        })
        .map((e) => e.category)),
    ).sort()

    const result: DayEntry[] = []
    for (let day = 1; day <= totalDays; day++) {
      result.push({ day, ...dayTotals.get(day) })
    }

    return { data: result, categories: cats, daysInMonth: totalDays }
  }, [expenses, currentMonth])

  const { data, categories, daysInMonth } = chartResult

  const chartRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const [hiddenKeys, setHiddenKeys] = useState<Set<string>>(new Set())
  const [zoomDomain, setZoomDomain] = useState<[number, number] | null>(null)
  const [refArea, setRefArea] = useState<{ x1: number; x2: number } | null>(null)

  const visibleData = useMemo(() => {
    if (!zoomDomain) return data
    return data.filter(
      (d) => d.day >= zoomDomain[0] && d.day <= zoomDomain[1],
    )
  }, [data, zoomDomain])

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

  function getDayFromClientX(clientX: number): number | null {
    const svg = chartRef.current?.querySelector('svg')
    if (!svg) return null
    const rect = svg.getBoundingClientRect()
    const plotWidth = rect.width - CHART_MARGIN_LEFT - CHART_MARGIN_RIGHT
    if (plotWidth <= 0) return null

    const currentMin = zoomDomain ? zoomDomain[0] : 1
    const currentMax = zoomDomain ? zoomDomain[1] : daysInMonth

    const xInPlot = clientX - rect.left - CHART_MARGIN_LEFT
    const fraction = Math.max(0, Math.min(1, xInPlot / plotWidth))
    return Math.round(currentMin + fraction * (currentMax - currentMin))
  }

  function handlePointerDown(e: React.PointerEvent): void {
    const day = getDayFromClientX(e.clientX)
    if (day == null) return
    isDragging.current = true
    setRefArea({ x1: day, x2: day })
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!isDragging.current) return
    const day = getDayFromClientX(e.clientX)
    if (day == null) return
    setRefArea((prev) => (prev ? { ...prev, x2: day } : null))
  }

  function handlePointerUp() {
    if (!isDragging.current) return
    isDragging.current = false
    setRefArea((prev) => {
      if (prev) {
        const x1 = Math.min(prev.x1, prev.x2)
        const x2 = Math.max(prev.x1, prev.x2)
        if (x1 !== x2) {
          setZoomDomain([x1, x2])
        }
      }
      return null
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
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/40">
          Daily Expenses
        </h3>
        {zoomDomain && (
          <button
            onClick={() => setZoomDomain(null)}
            className="btn btn-ghost btn-xs text-base-content/40"
          >
            Reset zoom
          </button>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 pb-2">
        <LegendButton
          label="Total"
          color="var(--color-base-content)"
          isHidden={hiddenKeys.has('total')}
          onClick={() => toggleKey('total')}
        />
        {categories.map((key) => (
          <LegendButton
            key={key}
            label={key}
            color={CATEGORY_COLORS[key] || '#6B7280'}
            isHidden={hiddenKeys.has(key)}
            onClick={() => toggleKey(key)}
          />
        ))}
      </div>
      <div
        ref={chartRef}
        className="h-80 w-full select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ touchAction: 'none' }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={visibleData}
            margin={{ top: 8, right: 8, bottom: 0, left: -12 }}
            barCategoryGap={zoomDomain ? '10%' : '2%'}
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
              domain={zoomDomain ? zoomDomain : [1, daysInMonth]}
              type="number"
              allowDataOverflow
            />
            <YAxis
              tick={{ fontSize: 12 }}
              className="text-base-content/60"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `฿${v}`}
              width={56}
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
                      `฿${Number(value).toFixed(0)}`,
                      name === 'total' ? 'Total' : String(name),
                    ]
              }
              labelFormatter={(day) => `Day ${String(day)}`}
              cursor={{ fill: 'var(--color-base-300)', opacity: 0.5 }}
            />
            {refArea && (
              <ReferenceArea
                x1={refArea.x1}
                x2={refArea.x2}
                strokeOpacity={0.3}
                stroke="var(--color-primary)"
                fill="var(--color-primary)"
                fillOpacity={0.08}
              />
            )}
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

function LegendButton({
  label,
  color,
  isHidden,
  onClick,
}: {
  label: string
  color: string
  isHidden: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex cursor-pointer items-center gap-1.5 text-xs transition-opacity"
      style={{ opacity: isHidden ? 0.4 : 1 }}
    >
      <span
        className="inline-block rounded-full"
        style={{ width: 8, height: 8, backgroundColor: color }}
      />
      <span
        className={
          isHidden
            ? 'line-through text-base-content/40'
            : 'text-base-content/70'
        }
      >
        {label}
      </span>
    </button>
  )
}
