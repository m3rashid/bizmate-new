import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/$workspaceSlug/forms/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/$workspaceSlug/forms/"!</div>;
}
