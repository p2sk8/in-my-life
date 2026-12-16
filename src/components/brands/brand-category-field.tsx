import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { useClickOutside } from '#/hooks/use-click-outside'
import {
  ALL_CATEGORIES,
  CATEGORY_COLORS,
  CATEGORY_ICONS,
} from '#/components/expenses/types'
import { useCategoryPickerMode } from '#/components/expenses/category-picker-provider'
import { CategoryPickerModal } from '#/components/expenses/category-picker-modal'

interface BrandCategoryFieldProps {
  value: string
  onChange: (category: string) => void
}

/** Full-width category picker for the brand form. */
export function BrandCategoryField({
  value,
  onChange,
}: BrandCategoryFieldProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))
  const { mode } = useCategoryPickerMode()
  const modalRef = useRef<HTMLDialogElement>(null)

  return mode === 'modal' ? (
    <div className="relative flex-1">
      <button
        type="button"
        onClick={() => modalRef.current?.showModal()}
        className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 w-full justify-between"
      >
        {value}
        <ChevronDown className="size-4 shrink-0" />
      </button>
      <CategoryPickerModal
        dialogRef={modalRef}
        selected={value}
        onSelect={(cat) => {
          if (cat) onChange(cat)
          modalRef.current?.close()
        }}
      />
    </div>
  ) : (
    <div ref={dropdownRef} className="relative flex-1">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 w-full justify-between"
      >
        <span className="flex items-center gap-2">
          {(() => {
            const Icon = CATEGORY_ICONS[value]
            const color = CATEGORY_COLORS[value]
            return <Icon className="size-4" style={{ color }} />
          })()}
          {value}
        </span>
        <ChevronDown className="size-4 shrink-0" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute left-0 z-10 mt-1 w-full rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg flex flex-col max-h-48 overflow-y-auto origin-top-left"
          >
            {ALL_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.Other
              const color = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => {
                    onChange(cat)
                    setIsOpen(false)
                  }}
                  className={`btn btn-ghost btn-xs justify-start text-left gap-2 ${
                    value === cat ? 'bg-primary/10 text-primary' : ''
                  }`}
                >
                  <Icon className="size-4 shrink-0" style={{ color }} />
                  {cat}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
