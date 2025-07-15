import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/$workspaceSlug/admin/activity-log")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/admin/activity-log"!</div>;
}
