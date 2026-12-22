import { ListTodo } from 'lucide-react'

import { Card } from '#/components/shared/card'
import { EmptyState } from '#/components/shared/empty-state'

export function TodoSkeleton() {
  return <div className="skeleton h-40 w-full rounded-2xl" />
}

export function TodoEmpty() {
  return (
    <Card>
      <EmptyState
        icon={ListTodo}
        text="No todos yet. Add your first task above."
      />
    </Card>
  )
}
