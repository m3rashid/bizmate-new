import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$workspaceSlug/hr/permissions')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/hr/permissions"!</div>
}
