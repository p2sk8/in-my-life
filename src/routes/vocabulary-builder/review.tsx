import { createFileRoute } from '@tanstack/react-router'

import { requireAuth } from '#/lib/auth'
import { ReviewPage } from '../../components/vocabulary/review-session'

export const Route = createFileRoute('/vocabulary-builder/review')({
  // Practice goes through every learning word, without the schedule.
  validateSearch: (search: Record<string, unknown>): { mode?: 'practice' } =>
    search.mode === 'practice' ? { mode: 'practice' } : {},
  beforeLoad: () => requireAuth(),
  component: function Review() {
    const { mode } = Route.useSearch()
    return <ReviewPage mode={mode ?? 'review'} />
  },
})
