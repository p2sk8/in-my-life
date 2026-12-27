import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ChevronRight, Trophy } from 'lucide-react'

import { CARD } from '#/components/shared/card'
import { leaderboardQueryOptions } from '#/queries/leaderboard'
import { nextStep, ordinal } from './ranking'

/** The way to the leaderboard from the words; hidden until it is set up. */
export function LeaderboardCard() {
  const { data: board } = useQuery(leaderboardQueryOptions)
  if (!board) return null
  const me = board.find(({ is_me }) => is_me)

  return (
    <Link
      to="/vocabulary-builder/leaderboard"
      className={`${CARD} flex items-center gap-3.5 px-4 py-3 hover:bg-base-200`}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl tint-primary/10 text-primary">
        <Trophy className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">
          {me
            ? `You are ${ordinal(me.rank)} of ${me.learners.toLocaleString('en-US')}`
            : 'Join the leaderboard'}
        </span>{' '}
        <span className="block text-xs text-base-content/70 md:text-sm">
          {me
            ? nextStep(board, me)
            : 'Choose a nickname and compare your words with others.'}
        </span>
      </span>
      <ChevronRight
        className="size-4 shrink-0 text-base-content/60"
        aria-hidden="true"
      />
    </Link>
  )
}
