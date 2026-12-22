import { ChartPie } from 'lucide-react'

import { AnimatedNumber } from '#/components/animated-number'
import { Card } from '#/components/shared/card'
import { MonthNav } from '#/components/shared/month-nav'
import { TotalTiles } from './total-tiles'
import { formatCurrency, getMonthYear } from './types'

interface HeaderProps {
  currentMonth: Date
  monthlyTotal: number
  totalIncome: number
  totalExpense: number
  onPrevMonth: () => void
  onNextMonth: () => void
  onOpenSummary: () => void
}

export function Header({
  currentMonth,
  monthlyTotal,
  totalIncome,
  totalExpense,
  onPrevMonth,
  onNextMonth,
  onOpenSummary,
}: HeaderProps) {
  return (
    <Card className="navy-panel space-y-3">
      <div className="flex items-center justify-between gap-2">
        <MonthNav onPrev={onPrevMonth} onNext={onNextMonth}>
          <p className="font-semibold whitespace-nowrap md:text-lg">
            {getMonthYear(currentMonth)}
          </p>
        </MonthNav>
        <button
          onClick={onOpenSummary}
          className="btn btn-ghost btn-sm h-10 gap-1.5 rounded-xl px-2 text-primary md:hidden"
        >
          <ChartPie className="size-4" aria-hidden="true" />
          Summary
        </button>
      </div>
      <p className="text-3xl font-bold tabular-nums md:text-4xl">
        <AnimatedNumber
          value={Math.round(monthlyTotal)}
          format={formatCurrency}
        />
      </p>
      <TotalTiles income={totalIncome} spending={totalExpense} />
    </Card>
  )
}
