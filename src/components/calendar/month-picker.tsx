import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const MONTHS = Array.from({ length: 12 }, (_, i) =>
  new Date(2000, i, 1).toLocaleDateString('en-US', { month: 'short' }),
)

interface MonthPickerProps {
  month: Date
  onPick: (month: Date) => void
}

export function MonthPicker({ month, onPick }: MonthPickerProps) {
  const [year, setYear] = useState(month.getFullYear())

  return (
    <div className="space-y-3 p-1">
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setYear(year - 1)}
          className="btn btn-ghost btn-square size-10 rounded-xl"
          aria-label="Previous year"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p aria-live="polite" className="font-bold tabular-nums">
          {year}
        </p>
        <button
          type="button"
          onClick={() => setYear(year + 1)}
          className="btn btn-ghost btn-square size-10 rounded-xl"
          aria-label="Next year"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {MONTHS.map((name, i) => {
          const isShown = i === month.getMonth() && year === month.getFullYear()
          return (
            <button
              key={name}
              type="button"
              aria-pressed={isShown}
              onClick={() => onPick(new Date(year, i, 1))}
              className={`btn rounded-xl ${isShown ? 'btn-primary' : 'btn-ghost'}`}
            >
              {name}
            </button>
          )
        })}
      </div>
    </div>
  )
}
