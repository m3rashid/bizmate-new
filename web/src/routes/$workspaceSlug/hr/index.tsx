import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/$workspaceSlug/hr/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/$workspaceSlug/hr/"!
      <Outlet />
    </div>
  );
}
