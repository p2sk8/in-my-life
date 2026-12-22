import { createFileRoute } from '@tanstack/react-router'

import { resourceMetadata } from '#/mcp/auth'

export const Route = createFileRoute(
  '/.well-known/oauth-protected-resource/mcp',
)({
  server: { handlers: { GET: ({ request }) => resourceMetadata(request) } },
})
