import type { ReactNode } from 'react'

interface SegmentedProps<T extends string> {
  label: string
  options: readonly { value: T; label: ReactNode; lang?: string }[]
  value: T
  onChange: (value: T) => void
}

/** A few choices side by side, one of them on. */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-base-200 p-1"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.lang}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`min-h-9 cursor-pointer rounded-lg px-1 py-1.5 text-sm transition-all duration-200 active:scale-95 ${
            option.value === value
              ? 'bg-base-100 font-semibold text-primary shadow-xs'
              : 'font-medium text-base-content/70 hover:text-base-content'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
