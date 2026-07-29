import type { RefObject } from 'react'
import { ALL_CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from './types'

interface CategoryPickerModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  selected: string | null
  onSelect: (category: string | null) => void
}

export function CategoryPickerModal({
  dialogRef,
  selected,
  onSelect,
}: CategoryPickerModalProps) {
  return (
    <dialog ref={dialogRef} className="modal">
      <div className="modal-box shadow-none">
        <h3 className="text-lg font-semibold">Select category</h3>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={() => onSelect(null)}
            className={`btn btn-sm justify-start gap-2 border text-left font-normal shadow-none ${
              selected === null
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-base-300 bg-base-100 text-base-content'
            }`}
          >
            All
          </button>
          {ALL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.Other
            const color = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other
            const isSelected = selected === cat
            return (
              <button
                key={cat}
                onClick={() => onSelect(cat)}
                className={`btn btn-sm justify-start gap-2 border text-left font-normal shadow-none ${
                  isSelected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-base-300 bg-base-100 text-base-content'
                }`}
              >
                <Icon className="size-4 shrink-0" style={{ color }} />
                {cat}
              </button>
            )
          })}
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  )
}
