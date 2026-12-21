import { createFileRoute } from '@tanstack/react-router'

import { requireAuth } from '#/lib/auth'
import { VocabularyView } from '../../components/vocabulary/vocabulary-view'

export const Route = createFileRoute('/vocabulary-builder/')({
  beforeLoad: () => requireAuth(),
  component: VocabularyView,
})
