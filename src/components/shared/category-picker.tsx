import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { useClickOutside } from '#/hooks/use-click-outside'
import { dropdownSide } from '#/lib/dropdown-side'
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../expenses/types'
import { useCategoryPickerMode } from '../expenses/category-picker-provider'
import { CategoryPickerModal } from '../expenses/category-picker-modal'
import { CategoryDropdownList } from './category-dropdown-list'

/** `w-40` in pixels. */
const DROPDOWN_WIDTH = 160

interface CategoryPickerProps {
  selected: string
  onSelect: (category: string) => void
  showIcon?: boolean
}

export function CategoryPicker({
  selected,
  onSelect,
  showIcon = true,
}: CategoryPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [side, setSide] = useState<'left' | 'right'>('left')
  const dropdownRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))
  const { mode } = useCategoryPickerMode()
  const modalRef = useRef<HTMLDialogElement>(null)

  const Icon = CATEGORY_ICONS[selected] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[selected] ?? CATEGORY_COLORS.Other

  const trigger = (
    <button
      type="button"
      onClick={(e) => {
        if (mode === 'modal') {
          modalRef.current?.showModal()
        } else {
          setSide(dropdownSide(e.currentTarget, DROPDOWN_WIDTH))
          setIsOpen(!isOpen)
        }
      }}
      className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
    >
      <span className="flex items-center gap-1.5">
        {showIcon && <Icon className="size-4" style={{ color }} />}
        <span>{selected}</span>
      </span>
      <ChevronDown className="size-4" />
    </button>
  )

  if (mode === 'modal') {
    return (
      <div className="relative">
        {trigger}
        <CategoryPickerModal
          dialogRef={modalRef}
          selected={selected}
          onSelect={(cat) => {
            if (cat) onSelect(cat)
            modalRef.current?.close()
          }}
        />
      </div>
    )
  }

  return (
    <div ref={dropdownRef} className="relative">
      {trigger}
      <CategoryDropdownList
        isOpen={isOpen}
        align={side}
        selected={selected}
        onSelect={(cat) => {
          onSelect(cat)
          setIsOpen(false)
        }}
      />
    </div>
  )
}
