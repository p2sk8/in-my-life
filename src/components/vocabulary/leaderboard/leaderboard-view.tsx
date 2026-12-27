import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, Trophy, UserRoundX } from 'lucide-react'
import { useState } from 'react'

import { ErrorAlert } from '#/components/error-alert'
import { Card } from '#/components/shared/card'
import { EmptyState } from '#/components/shared/empty-state'
import { Page } from '#/components/shared/page'
import { useMediaQuery } from '#/hooks/use-media-query'
import { LIVE_MS, leaderboardQueryOptions } from '#/queries/leaderboard'
import { Board } from './board'
import { LearnerPanel } from './learner-panel'
import { NicknameForm } from './nickname-form'

const BACK =
  'btn btn-ghost btn-sm -ml-2 h-10 rounded-xl text-base-content/70 self-start'

/**
 * The board, and the person compared with: beside it on a wide screen, in its
 * place on a phone.
 */
export function LeaderboardView({ learnerId }: { learnerId?: string }) {
  const {
    data: board,
    isLoadingError,
    refetch,
  } = useQuery({ ...leaderboardQueryOptions, refetchInterval: LIVE_MS })
  const isWide = useMediaQuery('(min-width: 48rem)')
  const [isEditing, setIsEditing] = useState(false)

  const me = board?.find(({ is_me }) => is_me)
  const others = board?.filter(({ is_me }) => !is_me) ?? []
  const chosen = others.find(({ id }) => id === learnerId)
  const shown = chosen ?? (isWide && !learnerId ? others.at(0) : undefined)

  const backToWords = (
    <Link to="/vocabulary-builder" className={BACK}>
      <ArrowLeft className="size-4" aria-hidden="true" />
      Words
    </Link>
  )

  if (!board || !me || isEditing) {
    return (
      <Page>
        {backToWords}
        {isLoadingError ? (
          <ErrorAlert
            message="Couldn't load the leaderboard."
            onRetry={() => void refetch()}
          />
        ) : board === null ? (
          <EmptyState
            icon={Trophy}
            text="The leaderboard is not set up in the database yet."
          />
        ) : board ? (
          <NicknameForm
            // Empty again after leaving.
            key={me?.id}
            me={me}
            onClose={() => setIsEditing(false)}
          />
        ) : (
          <div
            role="status"
            aria-label="Loading"
            className="skeleton h-96 rounded-2xl"
          />
        )}
      </Page>
    )
  }

  return (
    <Page width="wide">
      <div className={learnerId ? 'hidden md:block' : ''}>{backToWords}</div>
      {learnerId && (
        <Link
          to="/vocabulary-builder/leaderboard"
          className={`${BACK} md:hidden`}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Leaderboard
        </Link>
      )}
      <div className="grid items-start gap-6 md:grid-cols-2">
        <div className={`min-w-0 ${learnerId ? 'hidden md:block' : ''}`}>
          <Board
            board={board}
            me={me}
            selected={isWide ? shown?.id : undefined}
            onEdit={() => setIsEditing(true)}
          />
        </div>
        <div className="min-w-0">
          {shown ? (
            <LearnerPanel key={shown.id} learner={shown} />
          ) : (
            learnerId && (
              <Card>
                <EmptyState
                  icon={UserRoundX}
                  text="This learner is not on the leaderboard."
                />
              </Card>
            )
          )}
        </div>
      </div>
    </Page>
  )
}
