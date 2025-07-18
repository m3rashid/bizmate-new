import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import type { RouterRootContext } from "@/router";
import { parseUniqueSlug, uniqueIdPrefixes } from "@/lib/ids";
import { checkIfUserExistsInWorkspace } from "@/api/workspace";
import { PageContainer } from "@/components/layout/pageContainer";

export const Route = createFileRoute("/$workspaceSlug")({
  component: RouteComponent,
  beforeLoad: async (ctx) => {
    const context = ctx.context as RouterRootContext;
    if (!context.isAuthenticated) throw redirect({ to: "/auth/login", search: { next: ctx.location.pathname } });

    const decRes = parseUniqueSlug(ctx.params.workspaceSlug);
    if (decRes?.type !== uniqueIdPrefixes.workspace[1]) throw redirect({ to: "/unauthorized" });

    const res = await checkIfUserExistsInWorkspace(decRes.id);
    if (!res?.ok || res?.status !== 200) throw redirect({ to: "/unauthorized" });
  },
});

function RouteComponent() {
  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}
