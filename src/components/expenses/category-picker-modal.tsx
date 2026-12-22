import type { RefObject } from 'react'
import { Modal } from '../modal'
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
    <Modal dialogRef={dialogRef} boxClassName="shadow-none">
      <h3 className="font-display text-xl">Select category</h3>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          onClick={() => onSelect(null)}
          className={`btn h-10 rounded-xl justify-start gap-2 border text-left font-normal shadow-none ${
            selected === null
              ? 'border-primary tint-primary/10 text-primary'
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
              className={`btn h-10 rounded-xl justify-start gap-2 border text-left font-normal shadow-none ${
                isSelected
                  ? 'border-primary tint-primary/10 text-primary'
                  : 'border-base-300 bg-base-100 text-base-content'
              }`}
            >
              <Icon className="size-4 shrink-0" style={{ color }} />
              {cat}
            </button>
          )
        })}
      </div>
    </Modal>
  )
}
