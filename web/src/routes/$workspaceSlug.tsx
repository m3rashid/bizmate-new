import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { PageContainer } from "@/components/layout/pageContainer";
import type { RouterRootContext } from "@/router";

export const Route = createFileRoute("/$workspaceSlug")({
  component: RouteComponent,
  beforeLoad: (ctx) => {
    const context = ctx.context as RouterRootContext;
    if (!context.isAuthenticated) throw redirect({ to: "/auth/login", search: { next: ctx.location.pathname } });
  },
});

function RouteComponent() {
  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}
