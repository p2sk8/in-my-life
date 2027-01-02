import { createFileRoute } from '@tanstack/react-router'

import { appIconResponse } from '#/lib/app-icon-response'

/** The installed app's icon and manifest in the user's colors. */
export const Route = createFileRoute('/app-icon/$colors/$file')({
  server: {
    handlers: {
      GET: ({ params }) => appIconResponse(params.colors, params.file),
    },
  },
})
