import { createFileRoute } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'

import { useAppNames } from '#/components/app-names/app-names-provider'
import { ComingSoon } from '../components/coming-soon'

export const Route = createFileRoute('/vocabulary-builder')({
  component: RouteComponent,
})

function RouteComponent() {
  const { names } = useAppNames()
  return (
    <ComingSoon
      icon={<BookOpen className="size-8 md:size-10" />}
      title={names['vocabulary-builder']}
      description="Coming soon. Learn new words every day."
    />
  )
}
