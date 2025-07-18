import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/$workspaceSlug/admin/settings")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/admin/settings"!</div>;
}
