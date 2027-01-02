import { useRef, useState } from 'react'
import { ChevronDown, Minus, Plus, Wallet } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import type { Expense } from '../types'
import { useCategoryPickerMode } from '../category-picker-provider'
import { NewPocketModal } from './new-pocket-modal'
import { formatMoney, moneyIn, pocketStatus, spentByPocket } from './types'
import type { Pocket } from './types'
import { Modal } from '#/components/modal'
import { TagIcon } from '#/components/tags/tag-icon'
import { useClickOutside } from '#/hooks/use-click-outside'
import { dropdownSide } from '#/lib/dropdown-side'

/** `w-64` in pixels. */
const DROPDOWN_WIDTH = 256

const OPTION =
  'btn btn-ghost btn-sm h-10 w-full shrink-0 flex-nowrap justify-start gap-2'

interface PocketPickerProps {
  pockets: Pocket[]
  /** To show what is left in the month of `date`. */
  expenses: Expense[]
  date: Date
  selected: number | null
  onSelect: (id: number | null) => void
}

export function PocketPicker({
  pockets,
  expenses,
  date,
  selected,
  onSelect,
}: PocketPickerProps) {
  const { mode } = useCategoryPickerMode()
  const [isOpen, setIsOpen] = useState(false)
  const [side, setSide] = useState<'left' | 'right'>('left')
  const rootRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))
  const listRef = useRef<HTMLDialogElement>(null)
  const newRef = useRef<HTMLDialogElement>(null)
  const chosen = pockets.find(({ id }) => id === selected)
  const spent = spentByPocket(expenses, date)

  function close() {
    setIsOpen(false)
    listRef.current?.close()
  }

  function pick(id: number | null) {
    onSelect(id)
    close()
  }

  const options = (
    <>
      <button
        type="button"
        aria-pressed={!chosen}
        onClick={() => pick(null)}
        className={`${OPTION} font-normal ${chosen ? '' : 'tint-primary/10 text-primary'}`}
      >
        <Minus className="size-4 shrink-0" aria-hidden="true" />
        No pocket
      </button>
      {pockets.map((pocket) => {
        const isSelected = pocket.id === selected
        const { isOver, label } = pocketStatus(
          pocket,
          spent.get(pocket.id) ?? 0,
        )
        const money = moneyIn(pocket, expenses)
        const isShort = isOver || (money !== null && money < 0)
        return (
          <button
            type="button"
            key={pocket.id}
            aria-pressed={isSelected}
            onClick={() => pick(pocket.id)}
            className={`${OPTION} font-normal ${isSelected ? 'tint-primary/10 text-primary' : ''}`}
          >
            <TagIcon tag={pocket} className="size-4 shrink-0" />
            <span className="truncate">{pocket.name}</span>
            <span
              className={`ml-auto shrink-0 text-xs tabular-nums ${
                isShort
                  ? 'font-semibold text-danger'
                  : isSelected
                    ? ''
                    : 'text-base-content/70'
              }`}
            >
              {money === null ? label : formatMoney(money)}
            </span>
          </button>
        )
      })}
      <button
        type="button"
        onClick={() => {
          close()
          newRef.current?.showModal()
        }}
        className={`${OPTION} text-primary`}
      >
        <Plus className="size-4" aria-hidden="true" />
        New pocket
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
            listRef.current?.showModal()
            return
          }
          setSide(dropdownSide(e.currentTarget, DROPDOWN_WIDTH))
          setIsOpen(!isOpen)
        }}
        className={`btn btn-sm rounded-xl border gap-1 transition-all duration-200 active:scale-95 ${
          chosen
            ? 'border-primary tint-primary/10 text-primary'
            : 'border-base-300 bg-base-100 text-base-content/70'
        }`}
      >
        {chosen ? (
          <TagIcon tag={chosen} className="size-4" />
        ) : (
          <Wallet className="size-4" aria-hidden="true" />
        )}
        <span className="max-w-32 truncate">{chosen?.name ?? 'Pocket'}</span>
        <ChevronDown className="size-4" aria-hidden="true" />
      </button>

      {mode === 'modal' ? (
        <Modal dialogRef={listRef} boxClassName="shadow-none">
          <h3 className="font-display text-xl">Select pocket</h3>
          <div className="mt-4 flex flex-col">{options}</div>
        </Modal>
      ) : (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -4 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className={`absolute z-10 mt-1 flex max-h-72 w-64 flex-col overflow-y-auto rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg ${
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

      <NewPocketModal
        dialogRef={newRef}
        pockets={pockets}
        onCreated={onSelect}
      />
    </div>
  )
}

/** Under the form: what the chosen pocket has left before this expense. */
export function PocketNote({
  pocket,
  expenses,
  date,
}: {
  pocket: Pocket
  expenses: Expense[]
  date: Date
}) {
  const money = moneyIn(pocket, expenses)
  const hasLimit = pocket.monthly_limit !== null
  if (money === null && !hasLimit) return null
  const { isOver, label } = pocketStatus(
    pocket,
    spentByPocket(expenses, date).get(pocket.id) ?? 0,
  )
  const today = new Date()
  const isThisMonth =
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  const amount = (isBad: boolean) =>
    `font-semibold tabular-nums ${isBad ? 'text-danger' : 'text-base-content'}`
  return (
    <div className="space-y-0.5 text-xs text-base-content/70">
      {money !== null && (
        <p>
          Money in {pocket.name}:{' '}
          <span className={amount(money < 0)}>{formatMoney(money)}</span>
        </p>
      )}
      {hasLimit && (
        <p>
          {money === null
            ? `${pocket.name} ${isOver ? 'is' : 'has'}`
            : 'Limit:'}{' '}
          <span className={amount(isOver)}>{label}</span>{' '}
          {isThisMonth
            ? 'this month'
            : `in ${date.toLocaleDateString('en-US', { month: 'long' })}`}
        </p>
      )}
    </div>
  )
}
