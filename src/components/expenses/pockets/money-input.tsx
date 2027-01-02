import { useId } from 'react'

/** A labelled box for an amount in baht. */
export function MoneyInput({
  label,
  value,
  onChange,
  placeholder,
  suffix,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  suffix?: string
}) {
  const id = useId()
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="flex h-12 items-center rounded-xl bg-base-200 px-4 focus-within:outline-2 focus-within:outline-primary/40">
        <span className="text-lg font-bold text-base-content/60">฿</span>
        <input
          id={id}
          type="number"
          step="0.01"
          inputMode="decimal"
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-full min-w-0 flex-1 [appearance:textfield] bg-transparent px-2 text-lg font-bold tabular-nums outline-none placeholder:font-normal placeholder:text-base-content/60 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {suffix && (
          <span className="text-sm text-base-content/70">{suffix}</span>
        )}
      </div>
    </div>
  )
}
