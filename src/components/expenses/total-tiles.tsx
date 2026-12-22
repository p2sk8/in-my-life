import { AnimatedNumber } from '#/components/animated-number'
import { formatCurrency } from './types'

/** A month's income and spending, side by side. */
export function TotalTiles({
  income,
  spending,
}: {
  income: number
  spending: number
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-xl tint-income/10 px-3 py-2">
        <p className="text-xs text-base-content/70">Income</p>
        <p className="font-semibold tabular-nums text-income">
          <AnimatedNumber value={Math.round(income)} format={formatCurrency} />
        </p>
      </div>
      <div className="rounded-xl tint-spend/10 px-3 py-2">
        <p className="text-xs text-base-content/70">Spending</p>
        <p className="font-semibold tabular-nums text-spend">
          <AnimatedNumber
            value={Math.round(spending)}
            format={formatCurrency}
          />
        </p>
      </div>
    </div>
  )
}
