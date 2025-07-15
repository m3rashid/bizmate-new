import { createLazyFileRoute } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/$workspaceSlug/hr/users')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/hr/users"!</div>
}
