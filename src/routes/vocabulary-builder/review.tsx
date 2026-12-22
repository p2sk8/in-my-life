import { createFileRoute } from '@tanstack/react-router'

import { requireAuth } from '#/lib/auth'
import { ReviewPage } from '../../components/vocabulary/review-session'

export const Route = createFileRoute('/vocabulary-builder/review')({
  // Practice goes through every learning word, without the schedule.
  validateSearch: (
    search: Record<string, unknown>,
  ): { mode?: 'practice'; later?: true } => ({
    ...(search.mode === 'practice' && { mode: 'practice' }),
    // Adds the Learn later list.
    ...(search.later === true && { later: true }),
  }),
  beforeLoad: () => requireAuth(),
  component: function Review() {
    const { mode, later } = Route.useSearch()
    return <ReviewPage mode={mode ?? 'review'} withLater={later} />
  },
})
