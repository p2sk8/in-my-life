import { createFileRoute } from '@tanstack/react-router'
import { Calendar } from 'lucide-react'

import { ComingSoon } from '../components/coming-soon'

export const Route = createFileRoute('/calendar')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <ComingSoon
      icon={<Calendar className="size-8 md:size-10" />}
      title="Calendar"
      description="Coming soon. Keep track of important dates."
    />
  )
}
