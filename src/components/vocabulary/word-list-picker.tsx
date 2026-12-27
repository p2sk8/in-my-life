import { ChevronDown, CircleCheck } from 'lucide-react'
import { useRef } from 'react'

import { Modal } from '#/components/modal'
import { WORD_LISTS } from './word-lists'
import type { WordListId } from './word-lists'

interface WordListPickerProps {
  listId: WordListId
  /** Words already marked in each list, once known. */
  sorted?: Record<WordListId, number>
  /** Words of all the lists, each counted once. */
  distinct?: { sorted: number; total: number }
  onSelect: (id: WordListId) => void
}

/** Opens the lists in a modal, like the unit picker. */
export function WordListPicker({
  listId,
  sorted,
  distinct,
  onSelect,
}: WordListPickerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const current = WORD_LISTS.find(({ id }) => id === listId) ?? WORD_LISTS[0]

  return (
    <>
      <button
        type="button"
        aria-label={`Word list: ${current.name}`}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="btn h-auto w-full justify-between gap-3 rounded-xl border border-base-300 bg-base-100 px-3 py-2 text-left font-normal shadow-none"
      >
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-base-content">
            {current.name}
          </span>
          <span className="block truncate text-xs text-base-content/70">
            {current.about}
          </span>
        </span>
        <ChevronDown
          className="size-4 shrink-0 text-base-content/60"
          aria-hidden="true"
        />
      </button>
      <Modal
        dialogRef={dialogRef}
        label="Choose a word list"
        boxClassName="shadow-none"
      >
        <h3 className="font-display text-xl">Choose a word list</h3>
        {distinct && (
          <p className="mt-1 text-xs tabular-nums text-base-content/70">
            {distinct.sorted.toLocaleString('en-US')}/
            {distinct.total.toLocaleString('en-US')} distinct words explored
          </p>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {WORD_LISTS.map(({ id, name, about, size }) => {
            const isSelected = id === listId
            const isFinished = sorted !== undefined && sorted[id] >= size
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onSelect(id)
                  dialogRef.current?.close()
                }}
                className={`btn h-auto flex-col rounded-xl items-start justify-start gap-0.5 border px-3 py-2 text-left font-normal shadow-none ${
                  isFinished
                    ? `tint-success/15 ${isSelected ? 'border-primary' : 'tint-border-success/40'}`
                    : isSelected
                      ? 'border-primary tint-primary/10'
                      : 'border-base-300 bg-base-100'
                }`}
              >
                <span
                  className={`flex w-full items-center justify-between gap-2 text-sm font-semibold ${isSelected ? 'text-primary' : 'text-base-content'}`}
                >
                  {name}
                  {isFinished && (
                    <CircleCheck
                      className="size-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="text-xs text-base-content/70">{about}</span>
                <span className="text-xs tabular-nums text-base-content/70">
                  {isFinished && 'All '}
                  {sorted
                    ? `${sorted[id].toLocaleString('en-US')}/${size.toLocaleString('en-US')} sorted`
                    : `${size.toLocaleString('en-US')} words`}
                </span>
              </button>
            )
          })}
        </div>
      </Modal>
    </>
  )
}
