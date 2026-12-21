import { motion, AnimatePresence } from 'framer-motion'
import {
  ALL_CATEGORIES,
  CATEGORY_ICONS,
  CATEGORY_COLORS,
} from '../expenses/types'

interface CategoryDropdownListProps {
  isOpen: boolean
  selected: string
  onSelect: (category: string) => void
  align?: 'left' | 'right'
}

export function CategoryDropdownList({
  isOpen,
  selected,
  onSelect,
  align = 'right',
}: CategoryDropdownListProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -4 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className={`absolute z-10 mt-1 w-40 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg flex flex-col max-h-48 overflow-y-auto origin-top-${align} ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {ALL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.Other
            const color = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other
            return (
              <button
                type="button"
                key={cat}
                onClick={() => onSelect(cat)}
                className={`btn btn-ghost btn-xs justify-start text-left ${
                  selected === cat ? 'tint-primary/10 text-primary' : ''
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
  )
}
