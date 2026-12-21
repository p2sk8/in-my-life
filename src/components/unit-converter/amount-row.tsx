import { useId } from 'react'

import { flipSign } from './format'
import { UnitPicker } from './unit-picker'
import type { Unit } from './units'

interface AmountRowProps {
  label: string
  text: string
  onTextChange: (text: string) => void
  units: Unit[]
  unit: Unit | undefined
  onUnitChange: (id: string) => void
  pickerTitle: string
  signed?: boolean
}

export function AmountRow({
  label,
  text,
  onTextChange,
  units,
  unit,
  onUnitChange,
  pickerTitle,
  signed = false,
}: AmountRowProps) {
  const inputId = useId()
  const disabled = !unit

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="px-1 text-xs font-medium text-base-content/60"
      >
        {label}
      </label>
      <div className="flex h-14 items-center rounded-2xl bg-base-200 has-[input:focus]:outline-2 has-[input:focus]:outline-primary/40 md:h-16">
        {signed && (
          <button
            type="button"
            onClick={() => onTextChange(flipSign(text))}
            disabled={disabled}
            className="btn btn-ghost btn-sm btn-square ml-2 text-lg"
            aria-label={`Change sign of ${label}`}
          >
            ±
          </button>
        )}
        <input
          id={inputId}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          value={text}
          disabled={disabled}
          onChange={(e) => onTextChange(e.target.value)}
          className="h-full min-w-0 flex-1 bg-transparent px-4 text-2xl font-bold tabular-nums text-base-content outline-none placeholder:text-base-content/30 md:text-3xl"
        />
        <UnitPicker
          label={`${label} unit`}
          title={pickerTitle}
          units={units}
          unit={unit}
          onSelect={onUnitChange}
        />
      </div>
    </div>
  )
}
