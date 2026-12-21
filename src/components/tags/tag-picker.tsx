import { useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Check, ChevronDown, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { TagIcon } from './tag-icon'
import { Modal } from '#/components/modal'
import { useCategoryPickerMode } from '#/components/expenses/category-picker-provider'
import type { Tag } from '#/components/expenses/types'
import { useClickOutside } from '#/hooks/use-click-outside'
import { dropdownSide } from '#/lib/dropdown-side'

/** `w-52` in pixels. */
const DROPDOWN_WIDTH = 208

interface TagPickerProps {
  tags: Tag[]
  selected: number[]
  onChange: (tagIds: number[]) => void
}

export function TagPicker({ tags, selected, onChange }: TagPickerProps) {
  const navigate = useNavigate()
  const { mode } = useCategoryPickerMode()
  const [isOpen, setIsOpen] = useState(false)
  const [side, setSide] = useState<'left' | 'right'>('left')
  const rootRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))
  const dialogRef = useRef<HTMLDialogElement>(null)
  const chosen = tags.filter((t) => selected.includes(t.id))

  const toggle = (id: number) =>
    onChange(
      selected.includes(id)
        ? selected.filter((other) => other !== id)
        : [...selected, id],
    )

  const options = (
    <>
      {tags.map((tag) => {
        const isSelected = selected.includes(tag.id)
        return (
          <button
            type="button"
            key={tag.id}
            aria-pressed={isSelected}
            onClick={() => toggle(tag.id)}
            className={`btn btn-ghost btn-sm w-full shrink-0 justify-start gap-2 font-normal ${
              isSelected ? 'tint-primary/10 text-primary' : ''
            }`}
          >
            <TagIcon tag={tag} className="size-4 shrink-0" />
            <span className="truncate">{tag.name}</span>
            {isSelected && <Check className="ml-auto size-4 shrink-0" />}
          </button>
        )
      })}
      <button
        type="button"
        onClick={() => navigate({ to: '/expenses-tracker/tags' })}
        className="btn btn-ghost btn-sm w-full shrink-0 justify-start gap-2 text-primary"
      >
        <Plus className="size-4" />
        New tag
      </button>
    </>
  )

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={(e) => {
          if (mode === 'modal') {
            dialogRef.current?.showModal()
            return
          }
          setSide(dropdownSide(e.currentTarget, DROPDOWN_WIDTH))
          setIsOpen(!isOpen)
        }}
        className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
      >
        {chosen.length > 0 ? (
          <span className="flex items-center gap-1.5">
            <TagIcon tag={chosen[0]} className="size-4" />
            <span className="max-w-32 truncate">{chosen[0].name}</span>
            {chosen.length > 1 && <span>+{chosen.length - 1}</span>}
          </span>
        ) : (
          <span className="text-base-content/40">Tags</span>
        )}
        <ChevronDown className="size-4" />
      </button>

      {mode === 'modal' ? (
        <Modal dialogRef={dialogRef} boxClassName="shadow-none">
          <h3 className="text-lg font-semibold">Select tags</h3>
          <div className="mt-4 grid grid-cols-2 gap-1">{options}</div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn btn-primary btn-sm mt-3 w-full"
          >
            Done
          </button>
        </Modal>
      ) : (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -4 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className={`absolute z-10 mt-1 flex max-h-56 w-52 flex-col overflow-y-auto rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg ${
                side === 'right'
                  ? 'right-0 origin-top-right'
                  : 'left-0 origin-top-left'
              }`}
            >
              {options}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  )
}
