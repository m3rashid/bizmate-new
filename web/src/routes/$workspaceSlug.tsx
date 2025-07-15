import { createFileRoute, Outlet } from "@tanstack/react-router";

import { PageContainer } from "@/components/layout/pageContainer";

export const Route = createFileRoute("/$workspaceSlug")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}
