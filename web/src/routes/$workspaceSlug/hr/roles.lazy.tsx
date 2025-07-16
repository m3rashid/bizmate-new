import { createLazyFileRoute } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/$workspaceSlug/hr/roles')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/hr/roles"!</div>
}
