import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'

import { Modal } from '../modal'
import type { Unit } from './units'

interface UnitPickerProps {
  /** Names the button, as in "From unit". */
  label: string
  title: string
  units: Unit[]
  unit: Unit | undefined
  onSelect: (id: string) => void
}

/** Opens a list in a modal, like the category picker of the tracker. */
export function UnitPicker({
  label,
  title,
  units,
  unit,
  onSelect,
}: UnitPickerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        aria-label={`${label}: ${unit?.name ?? 'none'}`}
        aria-haspopup="dialog"
        disabled={!unit}
        onClick={() => dialogRef.current?.showModal()}
        className="btn mr-2 h-10 w-22 shrink-0 justify-between gap-1 rounded-xl border border-base-300 bg-base-100 px-3 text-sm font-semibold text-base-content shadow-none transition-all duration-200 active:scale-95 md:h-11 md:w-24"
      >
        <span className="truncate">{unit?.symbol ?? '…'}</span>
        <ChevronDown
          className="size-4 shrink-0 text-base-content/60"
          aria-hidden="true"
        />
      </button>
      <Modal dialogRef={dialogRef} label={title} boxClassName="shadow-none">
        <h3 className="font-display text-xl">{title}</h3>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {units.map(({ id, name, symbol }) => {
            const isSelected = id === unit?.id
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onSelect(id)
                  dialogRef.current?.close()
                }}
                className={`btn h-auto flex-col rounded-xl items-start gap-0.5 border px-3 py-2 text-left font-normal shadow-none ${
                  isSelected
                    ? 'border-primary tint-primary/10'
                    : 'border-base-300 bg-base-100'
                }`}
              >
                <span
                  className={`text-sm font-semibold ${isSelected ? 'text-primary' : 'text-base-content'}`}
                >
                  {symbol}
                </span>
                <span className="text-xs text-base-content/70">{name}</span>
              </button>
            )
          })}
        </div>
      </Modal>
    </>
  )
}
