import { createFileRoute } from '@tanstack/react-router'

import { requireAuth } from '#/lib/auth'
import { LeaderboardView } from '../../components/vocabulary/leaderboard/leaderboard-view'

export const Route = createFileRoute('/vocabulary-builder/leaderboard')({
  // The person whose words are compared.
  validateSearch: (search: Record<string, unknown>): { learner?: string } =>
    typeof search.learner === 'string' ? { learner: search.learner } : {},
  beforeLoad: () => requireAuth(),
  component: function Leaderboard() {
    const { learner } = Route.useSearch()
    return <LeaderboardView learnerId={learner} />
  },
})
