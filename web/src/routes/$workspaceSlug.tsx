import { createFileRoute, Outlet, redirect, useRouteContext } from "@tanstack/react-router";

import type { RouterRootContext } from "@/router";
import { parseUniqueSlug, uniqueIdPrefixes } from "@/lib/ids";
import { getCurrentWorkspace } from "@/api/workspace";
import { PageContainer } from "@/components/layout/pageContainer";
import { useTheme } from "@/hooks/useTheme";
import { useLayoutEffect } from "react";
import { numberToColorMode } from "@/components/workspace/themeSelector";

export const Route = createFileRoute("/$workspaceSlug")({
  component: RouteComponent,
  beforeLoad: async (ctx) => {
    const context = ctx.context as RouterRootContext;
    if (!context.isAuthenticated) throw redirect({ to: "/auth/login", search: { next: ctx.location.pathname } });

    const decRes = parseUniqueSlug(ctx.params.workspaceSlug);
    if (decRes?.type !== uniqueIdPrefixes.workspace[1]) throw redirect({ to: "/unauthorized" });

    const workspace = await getCurrentWorkspace(decRes.id);
    return { workspace };
  },
});

function RouteComponent() {
  const { setTheme, setColorMode } = useTheme();
  const { workspace } = useRouteContext({ from: Route.id });

  useLayoutEffect(() => {
    setTheme(workspace?.color_theme ?? "default");
    setColorMode(numberToColorMode[workspace?.color_mode ?? 0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workspace]);

  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}
