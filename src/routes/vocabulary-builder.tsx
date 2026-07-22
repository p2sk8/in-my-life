import { createFileRoute } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'

import { ComingSoon } from '../components/coming-soon'

export const Route = createFileRoute('/vocabulary-builder')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <ComingSoon
      icon={<BookOpen className="size-8 md:size-10" />}
      title="Vocabulary Builder"
      description="Coming soon. Learn new words every day."
    />
  )
}
