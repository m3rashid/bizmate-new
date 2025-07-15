import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/$workspaceSlug/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/"!</div>;
}
