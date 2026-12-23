import { useQuery } from '@tanstack/react-query'
import { Bot, Check, TriangleAlert, X } from 'lucide-react'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

import { useAuth } from '#/components/auth-provider'
import { ErrorAlert } from '#/components/error-alert'
import { Card } from '#/components/shared/card'
import {
  approvalQueryOptions,
  returnToAgent,
  useAnswerApproval,
} from '#/queries/agents'
import { describeReturnAddress } from './return-address'

const CAN = [
  'See your expenses, todos, calendar and vocabulary',
  'Add to them and change them',
  'See your email address',
]
const CANNOT = ['Delete anything', 'See your Google password']

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="w-full max-w-sm space-y-4 md:max-w-md">
      <div className="space-y-3 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl tint-primary/12 text-primary">
          <Bot className="size-7" aria-hidden="true" />
        </span>
        <h1 className="font-display text-2xl [overflow-wrap:anywhere]">
          {title}
        </h1>
      </div>
      {children}
    </Card>
  )
}

/** Asks the user whether an agent may use their account. */
export function ConsentCard({ authorizationId }: { authorizationId: string }) {
  const { user, isPending: isAuthPending, signInWithGoogle } = useAuth()

  if (!authorizationId) {
    return (
      <Frame title="Nothing to approve">
        <p className="text-center text-sm text-base-content/70">
          Start connecting from your AI agent, and it will bring you back here.
        </p>
      </Frame>
    )
  }
  if (isAuthPending) return <Loading />
  if (!user) {
    return (
      <Frame title="Connect an AI agent">
        <p className="text-center text-sm text-base-content/70">
          Sign in first to see what it asks for.
        </p>
        <button
          type="button"
          onClick={() => void signInWithGoogle(authorizationId)}
          className="btn btn-primary h-12 w-full rounded-xl"
        >
          Sign in with Google
        </button>
      </Frame>
    )
  }
  return <Request authorizationId={authorizationId} email={user.email} />
}

const Loading = () => (
  <span
    className="loading loading-spinner"
    role="status"
    aria-label="Loading"
  />
)

function Request({
  authorizationId,
  email,
}: {
  authorizationId: string
  email: string | undefined
}) {
  const { data, isPending, isError } = useQuery(
    approvalQueryOptions(authorizationId),
  )
  const answer = useAnswerApproval(authorizationId)
  // Allowed before: go straight back.
  const redirectUrl = data && 'redirect_url' in data ? data.redirect_url : null
  useEffect(() => {
    if (redirectUrl) returnToAgent(redirectUrl)
  }, [redirectUrl])

  if (isError) {
    return (
      <Frame title="This request has expired">
        <p className="text-center text-sm text-base-content/70">
          Go back to your AI agent and connect again.
        </p>
      </Frame>
    )
  }
  if (isPending || !('client' in data)) return <Loading />

  const { label, isKnown } = describeReturnAddress(data.redirect_uri)
  // Once answered, the browser is on its way back to the agent.
  const isAnswered = answer.isPending || answer.isSuccess

  return (
    <Frame title={`Let ${data.client.name || 'an AI agent'} use In My Life?`}>
      <dl className="space-y-2 rounded-xl bg-base-200 p-3 text-sm">
        <div>
          <dt className="text-xs text-base-content/70">Goes back to</dt>
          <dd className="font-medium break-all">{label}</dd>
        </div>
        <div>
          <dt className="text-xs text-base-content/70">Your account</dt>
          <dd className="font-medium break-all">{email}</dd>
        </div>
      </dl>

      {!isKnown && (
        <p
          role="note"
          className="flex gap-2 rounded-xl border tint-border-danger/25 tint-danger/10 p-3 text-sm"
        >
          <TriangleAlert
            className="mt-0.5 size-4 shrink-0 text-danger"
            aria-hidden="true"
          />
          We don’t know this address, and any program can use the name of a
          known agent. Allow it only if you trust the address above.
        </p>
      )}

      <Points title="It can" items={CAN} isAllowed />
      <Points title="It can’t" items={CANNOT} />

      <p className="text-xs text-base-content/70">
        What it reads is sent to the company behind the agent. Allow this only
        if you started it yourself. You can disconnect it in Settings.
      </p>

      {answer.isError && (
        <ErrorAlert message="That didn’t work. The request may have expired: connect again from your AI agent." />
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={isAnswered}
          onClick={() => answer.mutate(false)}
          className="btn h-12 rounded-xl border-base-300 bg-base-100 shadow-none"
        >
          Deny
        </button>
        <button
          type="button"
          disabled={isAnswered}
          onClick={() => answer.mutate(true)}
          className="btn btn-primary h-12 rounded-xl"
        >
          Allow
        </button>
      </div>
    </Frame>
  )
}

function Points({
  title,
  items,
  isAllowed = false,
}: {
  title: string
  items: string[]
  isAllowed?: boolean
}) {
  const Icon = isAllowed ? Check : X
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-1 space-y-1 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <Icon
              className={`mt-0.5 size-4 shrink-0 ${isAllowed ? 'text-primary' : 'text-base-content/60'}`}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
