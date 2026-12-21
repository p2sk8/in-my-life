import { Suspense, lazy } from 'react'
import type { ComponentProps } from 'react'

/**
 * The charts, downloaded separately. The chart library is far bigger than the
 * pages that use it, so importing it directly makes a tap on them wait.
 * Always import the charts from here.
 */
const Donut = lazy(() =>
  import('./donut-chart').then((m) => ({ default: m.DonutChart })),
)
const Daily = lazy(() =>
  import('./expenses-chart').then((m) => ({ default: m.ExpensesChart })),
)

export function DonutChart(props: ComponentProps<typeof Donut>) {
  const { size, label } = props
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="skeleton rounded-full"
            style={{ width: size, height: size }}
          />
          <p className="text-sm text-base-content/60">{label}</p>
        </div>
      }
    >
      <Donut {...props} />
    </Suspense>
  )
}

export function ExpensesChart(props: ComponentProps<typeof Daily>) {
  return (
    <Suspense fallback={<div className="skeleton h-64 w-full rounded-xl" />}>
      <Daily {...props} />
    </Suspense>
  )
}
