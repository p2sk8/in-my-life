import { BookOpen, Check, GraduationCap, Undo2 } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'

import { CartoonMark } from './cartoon-mark'
import type { WordEntry } from './types'
import { showWord } from './words'

const SIZE_KEY = 'vocabulary-batch-size'
const SIZES = Array.from({ length: 25 }, (_, i) => i + 1)
const DEFAULT_SIZE = 5

/** The saved batch size, from 1 to 25. */
export function savedBatchSize(): number {
  const size = Number(localStorage.getItem(SIZE_KEY))
  return SIZES.includes(size) ? size : DEFAULT_SIZE
}

export function BatchSizeSelect({
  size,
  onResize,
}: {
  size: number
  onResize: (size: number) => void
}) {
  return (
    <label className="flex items-center justify-between gap-2 text-sm text-base-content/70">
      Words per batch
      <select
        value={size}
        onChange={(e) => {
          const next = Number(e.target.value)
          localStorage.setItem(SIZE_KEY, String(next))
          onResize(next)
        }}
        className="select select-sm w-20 rounded-xl text-base md:text-sm"
      >
        {SIZES.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
    </label>
  )
}

interface ExploreBatchProps {
  /** The next words to sort; the first `size` are shown. */
  entries: WordEntry[]
  size: number
  /** Words not tapped become Known; tapped ones go to Learning. */
  onDone: (known: WordEntry[], learn: WordEntry[]) => void
  /** Set after a batch, to take it back. */
  lastBatch: { known: number; learn: number } | null
  onUndo: () => void
  /** Opens the word's meaning card. */
  onOpen: (word: string) => void
}

/** A few words at a time: tap the ones you don't know, then one button. */
export function ExploreBatch({
  entries,
  size,
  onDone,
  lastBatch,
  onUndo,
  onOpen,
}: ExploreBatchProps) {
  const batch = entries.slice(0, size)
  const wordsRef = useRef<HTMLDivElement>(null)
  /** Where the words were on screen when the button was pressed. */
  const anchorRef = useRef<number | null>(null)
  const batchKey = batch.map(({ word }) => word).join(' ')

  // Keep the next batch where the last one was, whatever appears above it.
  useLayoutEffect(() => {
    const words = wordsRef.current
    const before = anchorRef.current
    anchorRef.current = null
    if (!words || before === null) return
    window.scrollBy(0, words.getBoundingClientRect().top - before)
  }, [batchKey])

  function done(known: WordEntry[], learn: WordEntry[]) {
    anchorRef.current = wordsRef.current?.getBoundingClientRect().top ?? null
    onDone(known, learn)
  }
  return (
    <div className="mt-3 space-y-3">
      {lastBatch && (
        <div
          role="status"
          className="flex items-center justify-between gap-2 rounded-xl bg-base-200 px-3 py-2 text-sm"
        >
          <span>
            {lastBatch.known} known
            {lastBatch.learn > 0 && `, ${lastBatch.learn} to learn`}
          </span>
          <button
            type="button"
            onClick={onUndo}
            className="btn btn-ghost btn-sm rounded-xl text-base-content/70"
          >
            <Undo2 className="size-3.5" aria-hidden="true" />
            Undo
          </button>
        </div>
      )}
      <div ref={wordsRef} className="space-y-3">
        {batch.length > 0 && (
          <Batch
            batchKey={batchKey}
            batch={batch}
            onDone={done}
            onOpen={onOpen}
          />
        )}
      </div>
    </div>
  )
}

function Batch({
  batchKey,
  batch,
  onDone,
  onOpen,
}: {
  batchKey: string
  batch: WordEntry[]
  onDone: ExploreBatchProps['onDone']
  onOpen: ExploreBatchProps['onOpen']
}) {
  const [unknown, setUnknown] = useState<ReadonlySet<string>>(new Set())
  // A new batch starts with nothing tapped, but a word marked in its meaning
  // card leaves the others as they were tapped. The rows and the button stay on
  // the page, as phones can scroll away when the tapped button is removed.
  const [shownKey, setShownKey] = useState(batchKey)
  if (shownKey !== batchKey) {
    setShownKey(batchKey)
    setUnknown(
      new Set(
        batch.map(({ word }) => word).filter((word) => unknown.has(word)),
      ),
    )
  }
  const learn = batch.filter(({ word }) => unknown.has(word))
  const known = batch.filter(({ word }) => !unknown.has(word))

  function toggle(word: string) {
    const next = new Set(unknown)
    if (next.has(word)) next.delete(word)
    else next.add(word)
    setUnknown(next)
  }

  return (
    <>
      <p className="text-xs text-base-content/70">
        Tap the words you don’t know. The rest become Known.
      </p>
      <ul className="space-y-2">
        {batch.map((entry, index) => {
          const isUnknown = unknown.has(entry.word)
          return (
            // By place, so the rows stay as the words change.
            <li
              key={index}
              className={`flex items-stretch overflow-hidden rounded-xl border transition-all duration-200 ${
                isUnknown
                  ? 'tint-warning/15 tint-border-warning/50'
                  : 'border-base-300 bg-base-100'
              }`}
            >
              <button
                type="button"
                aria-pressed={isUnknown}
                onClick={() => toggle(entry.word)}
                className="flex min-w-0 flex-1 cursor-pointer touch-manipulation items-center gap-3 rounded-l-xl py-2.5 pr-2 pl-3 text-left -outline-offset-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="truncate font-semibold text-base-content">
                      {showWord(entry.word)}
                    </span>{' '}
                    <CartoonMark word={entry.word} />
                    {entry.rank !== null && (
                      <span className="text-xs tabular-nums text-base-content/60">
                        #{entry.rank}
                      </span>
                    )}
                  </span>
                  <span className="line-clamp-2 text-xs text-base-content/70 md:text-sm">
                    {entry.meaning}
                  </span>
                </span>
                <span
                  className={`flex shrink-0 items-center gap-1 text-xs font-medium ${
                    isUnknown
                      ? 'text-[light-dark(var(--color-amber-700),var(--color-amber-300))]'
                      : 'text-base-content/60'
                  }`}
                >
                  {isUnknown ? (
                    <>
                      <GraduationCap className="size-4" aria-hidden="true" />
                      Learn
                    </>
                  ) : (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      Known
                    </>
                  )}
                </span>
              </button>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Meaning of ${showWord(entry.word)}`}
                onClick={() => onOpen(entry.word)}
                className="flex w-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-r-xl border-l border-base-300 text-primary -outline-offset-2"
              >
                <BookOpen className="size-4" aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        onClick={() => onDone(known, learn)}
        className="btn btn-primary btn-block h-12 rounded-xl"
      >
        {learn.length === 0
          ? batch.length === 1
            ? 'I know it'
            : `I know all ${batch.length}`
          : known.length === 0
            ? `Learn ${learn.length === 1 ? 'it' : `all ${learn.length}`}`
            : `${known.length} known, ${learn.length} to learn`}
      </button>
    </>
  )
}
