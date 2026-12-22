import { CartoonMark } from './cartoon-mark'
import { MarkButtons } from './mark-buttons'
import { ProgressBar } from './progress-bar'
import type { WordEntry, WordStatus } from './types'
import { showWord } from './words'

interface WordRowProps {
  entry: WordEntry
  status: WordStatus
  /** Toward known, for learning words. */
  progress?: number
  onOpen: () => void
  onMark: (status: WordStatus) => void
}

export function WordRow({
  entry,
  status,
  progress,
  onOpen,
  onMark,
}: WordRowProps) {
  return (
    <li className="flex items-center gap-3 py-3">
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className="min-w-0 flex-1 cursor-pointer text-left"
      >
        <span className="flex items-baseline gap-2">
          <span className="truncate text-base font-semibold text-base-content">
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
        {progress !== undefined && (
          <ProgressBar value={progress} className="mt-1.5 w-32" />
        )}
      </button>
      <MarkButtons word={entry.word} status={status} onMark={onMark} />
    </li>
  )
}
