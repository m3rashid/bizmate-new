import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/$workspaceSlug/hr/permissions")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/hr/permissions"!</div>;
}
