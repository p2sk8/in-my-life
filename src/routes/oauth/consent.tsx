import { createFileRoute } from '@tanstack/react-router'

import { ConsentCard } from '#/components/agents/consent-card'

/** Supabase sends the user here when an AI agent asks for access. */
export const Route = createFileRoute('/oauth/consent')({
  validateSearch: (
    search: Record<string, unknown>,
  ): { authorization_id?: string } =>
    typeof search.authorization_id === 'string'
      ? { authorization_id: search.authorization_id }
      : {},
  // Kept out of frames, where another site could trick someone into Allow.
  headers: () => ({
    'Content-Security-Policy': "frame-ancestors 'none'",
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
  }),
  component: function Consent() {
    const { authorization_id: authorizationId = '' } = Route.useSearch()
    return (
      <div className="flex flex-1 items-center justify-center p-4">
        <ConsentCard authorizationId={authorizationId} />
      </div>
    )
  },
})
