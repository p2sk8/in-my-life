import { useState } from 'react'
import { ArrowDownUp } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { useClickOutside } from '#/hooks/use-click-outside'
import { SORT_OPTIONS } from './sorting'
import type { SortKey } from './sorting'

interface SortMenuProps {
  value: SortKey
  onChange: (value: SortKey) => void
}

export function SortMenu({ value, onChange }: SortMenuProps) {
  const [showSort, setShowSort] = useState(false)
  const sortRef = useClickOutside<HTMLDivElement>(
    () => setShowSort(false),
    showSort,
  )

  return (
    <div ref={sortRef} className="relative">
      <button
        onClick={() => setShowSort(!showSort)}
        className="btn btn-ghost btn-sm gap-1 rounded-xl text-base-content/70"
        aria-haspopup="menu"
        aria-expanded={showSort}
      >
        <ArrowDownUp className="size-3.5" />
        {SORT_OPTIONS.find((o) => o.value === value)?.label}
      </button>
      <AnimatePresence>
        {showSort && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute right-0 z-10 mt-1 w-36 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg origin-top-right"
          >
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  onChange(opt.value)
                  setShowSort(false)
                }}
                className={`btn btn-ghost btn-sm w-full rounded-lg font-normal justify-start text-left ${
                  value === opt.value ? 'tint-primary/10 text-primary' : ''
                }`}
              >
                {opt.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
