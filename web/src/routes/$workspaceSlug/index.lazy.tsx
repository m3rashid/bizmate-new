import { Outlet, createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/$workspaceSlug/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
