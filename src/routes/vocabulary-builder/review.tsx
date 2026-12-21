import { createFileRoute } from '@tanstack/react-router'

import { requireAuth } from '#/lib/auth'
import { ReviewPage } from '../../components/vocabulary/review-session'

export const Route = createFileRoute('/vocabulary-builder/review')({
  beforeLoad: () => requireAuth(),
  component: ReviewPage,
})
