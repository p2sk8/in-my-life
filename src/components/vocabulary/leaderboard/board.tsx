import { Link } from '@tanstack/react-router'
import { ChevronRight, Pencil } from 'lucide-react'

import { CARD } from '#/components/shared/card'
import { Avatar } from './avatar'
import { nextStep, ordinal } from './ranking'
import type { Learner } from './ranking'

const ROW = 'flex min-h-16 w-full items-center gap-3 py-2.5 pl-3 text-left'
const count = (n: number) => n.toLocaleString('en-US')

/** Everyone, by Known words. */
export function Board({
  board,
  me,
  selected,
  onEdit,
}: {
  board: Learner[]
  me: Learner
  /** The person compared with beside the board, on a wide screen. */
  selected?: string
  onEdit: () => void
}) {
  return (
    <div className="space-y-4">
      <section
        aria-label="Your place"
        className="navy-panel flex items-center gap-4 rounded-2xl border tint-border-primary/25 tint-primary/7 p-4"
      >
        <p className="font-display text-5xl leading-none">{ordinal(me.rank)}</p>
        <div className="min-w-0 flex-1">
          <p className="font-semibold break-words">
            {me.nickname}, {count(me.known)} known
          </p>
          <p className="text-sm text-base-content/70">{nextStep(board, me)}</p>
        </div>
        <button
          type="button"
          onClick={onEdit}
          aria-label="Change nickname"
          className="btn btn-ghost btn-square size-11 rounded-xl"
        >
          <Pencil className="size-4" aria-hidden="true" />
        </button>
      </section>

      <section className={`${CARD} overflow-hidden`}>
        <div className="flex items-baseline justify-between gap-3 px-4 pt-3.5 pb-2.5">
          <h1 className="font-display text-xl">Leaderboard</h1>
          <p className="text-xs text-base-content/70 md:text-sm">
            Live · {count(me.learners)} learner{me.learners === 1 ? '' : 's'}
          </p>
        </div>
        <ol className="divide-y divide-base-300 border-t border-base-300">
          {board.map((learner) => (
            <li key={learner.id}>
              {learner.is_me ? (
                <div className={`${ROW} tint-primary/10 pr-10`}>
                  <Row learner={learner} />
                </div>
              ) : (
                <Link
                  to="/vocabulary-builder/leaderboard"
                  search={{ learner: learner.id }}
                  // On a wide screen the list stays where it is.
                  resetScroll={selected === undefined}
                  aria-current={learner.id === selected ? 'true' : undefined}
                  className={`${ROW} pr-3 hover:bg-base-200 ${
                    learner.id === selected
                      ? 'bg-base-200 shadow-[inset_3px_0_0_var(--color-primary)]'
                      : ''
                  }`}
                >
                  <Row learner={learner} />
                  <ChevronRight
                    className="size-4 shrink-0 text-base-content/60"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>
      <p className="px-1 text-xs text-base-content/70 md:text-sm">
        Tap someone to compare words. Notes and your own Thai meanings are never
        shown.
      </p>
    </div>
  )
}

function Row({ learner }: { learner: Learner }) {
  return (
    <>
      <span
        className={`w-7 shrink-0 text-center text-lg font-semibold tabular-nums ${
          learner.rank <= 3 ? 'text-primary' : 'text-base-content/70'
        }`}
      >
        {learner.rank}
      </span>{' '}
      <Avatar nickname={learner.nickname} onTint={learner.is_me} />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">
          {learner.nickname}
          {learner.is_me && ' (you)'}
        </span>{' '}
        <span className="block text-xs text-base-content/70">
          {count(learner.learning)} learning · {count(learner.later)} later
        </span>
      </span>{' '}
      <span className="shrink-0 text-right">
        <span className="block text-lg leading-tight font-bold tabular-nums">
          {count(learner.known)}
        </span>{' '}
        <span className="block text-xs text-base-content/70">known</span>
      </span>
    </>
  )
}
