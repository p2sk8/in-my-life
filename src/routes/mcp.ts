import { createFileRoute } from '@tanstack/react-router'

import { authenticate } from '#/mcp/auth'
import { mcpHandler } from '#/mcp/server'

/** Where AI agents connect. See `src/mcp`. */
export const Route = createFileRoute('/mcp')({
  server: {
    handlers: {
      ANY: async ({ request }) => {
        const authInfo = await authenticate(request)
        if (authInfo instanceof Response) return authInfo
        return mcpHandler.fetch(request, { authInfo })
      },
    },
  },
})
