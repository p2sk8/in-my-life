import { useState } from 'react'
import { Trophy } from 'lucide-react'

import { ErrorAlert } from '#/components/error-alert'
import { Card } from '#/components/shared/card'
import { useLeaveLeaderboard, useSaveNickname } from '#/queries/leaderboard'
import { MAX_NICKNAME, MIN_NICKNAME, cleanNickname } from './ranking'
import type { Learner } from './ranking'

/** Joins the leaderboard; for someone already on it, changes their nickname. */
export function NicknameForm({
  me,
  onClose,
}: {
  me?: Learner
  onClose?: () => void
}) {
  const save = useSaveNickname()
  const leave = useLeaveLeaderboard()
  const [text, setText] = useState(me?.nickname ?? '')
  const nickname = cleanNickname(text)
  const isPending = save.isPending || leave.isPending
  const error = save.error ?? leave.error

  return (
    <Card as="section" className="mx-auto w-full max-w-lg">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          leave.reset()
          save.mutate(nickname, { onSuccess: onClose })
        }}
      >
        <Trophy className="size-8 text-primary" aria-hidden="true" />
        <div className="space-y-2">
          <h1 className="font-display text-2xl">
            {me ? 'Change your nickname' : 'Choose your nickname'}
          </h1>
          <p>This is the name other learners see on the leaderboard.</p>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="nickname" className="text-sm font-semibold">
            Nickname
          </label>
          <input
            id="nickname"
            type="text"
            autoComplete="off"
            required
            minLength={MIN_NICKNAME}
            maxLength={MAX_NICKNAME}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-describedby="nickname-hint"
            className="input h-12 w-full rounded-xl text-base"
          />
          <p id="nickname-hint" className="text-xs text-base-content/70">
            {MIN_NICKNAME} to {MAX_NICKNAME} characters. Change it any time.
          </p>
        </div>
        <dl className="space-y-2 rounded-xl bg-base-200 p-3.5 text-sm">
          <div>
            <dt className="font-semibold">Others on the leaderboard can see</dt>
            <dd>Your Known, Learning and Later words</dd>
          </div>
          <div>
            <dt className="font-semibold">Only you can see</dt>
            <dd>Your email, notes and own Thai meanings</dd>
          </div>
        </dl>
        {error && <ErrorAlert message={error.message} />}
        <button
          type="submit"
          disabled={isPending || nickname.length < MIN_NICKNAME}
          className="btn btn-primary h-12 w-full rounded-xl"
        >
          {me ? 'Save' : 'Show the leaderboard'}
        </button>
        {me && (
          <div className="flex justify-between gap-2">
            <button
              type="button"
              disabled={isPending}
              onClick={() => {
                save.reset()
                leave.mutate(me.id, { onSuccess: onClose })
              }}
              className="btn btn-ghost h-11 rounded-xl px-3 text-danger"
            >
              Leave the leaderboard
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost h-11 rounded-xl px-3"
            >
              Cancel
            </button>
          </div>
        )}
      </form>
    </Card>
  )
}
