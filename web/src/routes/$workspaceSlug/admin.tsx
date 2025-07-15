import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$workspaceSlug/admin')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/admin"!</div>
}
