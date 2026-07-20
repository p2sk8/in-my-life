import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/test1')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/test1"!</div>
}
