import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

const ARROW = 'btn btn-ghost btn-square size-10 rounded-xl text-base-content/70'

/** The month being shown, with arrows to the ones beside it. */
export function MonthNav({
  children,
  onPrev,
  onNext,
}: {
  children: ReactNode
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="-ml-2 flex min-w-0 items-center">
      <button
        type="button"
        onClick={onPrev}
        className={ARROW}
        aria-label="Previous month"
      >
        <ChevronLeft className="size-5" />
      </button>
      {children}
      <button
        type="button"
        onClick={onNext}
        className={ARROW}
        aria-label="Next month"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  )
}
