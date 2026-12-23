import { useQuery } from '@tanstack/react-query'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

import { useAuth } from '#/components/auth-provider'
import { ErrorAlert } from '#/components/error-alert'
import {
  connectedAgentsQueryOptions,
  useDisconnectAgent,
} from '#/queries/agents'
import { Section } from './section'

/** How to connect an AI agent, and the ones that are. */
export function AgentsSection() {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return null
  return (
    <Section title="AI agents">
      <ConnectHelp />
      <ConnectedAgents />
    </Section>
  )
}

function ConnectHelp() {
  const address = `${window.location.origin}/mcp`
  const [isCopied, setIsCopied] = useState(false)

  return (
    <div className="space-y-2 py-3">
      <p className="text-sm">
        Let AI agents read, add and change your data by chat. They can’t delete
        anything.
      </p>
      <div className="flex items-center gap-2 rounded-xl bg-base-200 py-1 pr-1 pl-3">
        <code className="min-w-0 flex-1 text-xs break-all">{address}</code>
        <button
          type="button"
          onClick={() =>
            void navigator.clipboard
              .writeText(address)
              .then(() => setIsCopied(true))
          }
          className="btn btn-ghost h-10 shrink-0 gap-1.5 rounded-xl px-3 text-sm text-primary"
        >
          {isCopied ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Copy className="size-4" aria-hidden="true" />
          )}
          <span>
            {isCopied ? 'Copied' : 'Copy'}{' '}
            <span className="sr-only">the address for agents</span>
          </span>
        </button>
      </div>
      <p className="text-xs text-base-content/70">
        In Claude, open Settings, then Connectors, add a custom connector and
        paste this address. Other agents work too, such as Antigravity: add it
        there as a remote MCP server.
      </p>
    </div>
  )
}

function ConnectedAgents() {
  const {
    data: agents,
    isPending,
    isError,
  } = useQuery(connectedAgentsQueryOptions)
  const disconnect = useDisconnectAgent()

  if (isPending) {
    return <span className="loading loading-spinner loading-sm my-3" />
  }
  if (isError) {
    return (
      <p className="pt-3 text-sm text-base-content/70">
        Couldn’t load your connected agents.
      </p>
    )
  }
  return (
    <div className="space-y-2 pt-3">
      {disconnect.isError && (
        <ErrorAlert
          message="Couldn’t disconnect the agent."
          onDismiss={disconnect.reset}
        />
      )}
      {agents.length === 0 ? (
        <p className="text-sm text-base-content/70">No agents connected.</p>
      ) : (
        <ul className="space-y-2">
          {agents.map(({ client, granted_at }) => (
            <li
              key={client.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {client.name || 'Unnamed agent'}
                </p>
                <p className="text-xs text-base-content/70">
                  Since{' '}
                  {new Date(granted_at).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <button
                type="button"
                disabled={disconnect.isPending}
                onClick={() => disconnect.mutate(client.id)}
                className="btn btn-ghost h-10 shrink-0 rounded-xl border-base-300 px-3 text-sm text-danger"
              >
                <span>
                  Disconnect <span className="sr-only">{client.name}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
