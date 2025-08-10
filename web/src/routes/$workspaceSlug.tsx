import { useLayoutEffect } from "react";
import { createFileRoute, Outlet, redirect, useRouteContext } from "@tanstack/react-router";

import { useTheme } from "@/hooks/useTheme";
import type { RouterRootContext } from "@/router";
import { getCurrentWorkspace } from "@/api/workspace";
import { parseUniqueSlug, uniqueIdPrefixes } from "@/lib/ids";
import { PageContainer } from "@/components/layout/pageContainer";
import { numberToColorMode } from "@/components/workspace/themeSelector";

export const Route = createFileRoute("/$workspaceSlug")({
  component: RouteComponent,
  beforeLoad: async (ctx) => {
    const context = ctx.context as RouterRootContext;
    if (!context.isAuthenticated) throw redirect({ to: "/auth/login", search: { next: ctx.location.pathname } });

    const decRes = parseUniqueSlug(ctx.params.workspaceSlug);
    if (!decRes || !decRes.id || decRes.id <= 0 || decRes.type !== uniqueIdPrefixes.workspace[1]) {
      throw redirect({ to: "/unauthorized" });
    }

    try {
      const workspace = await getCurrentWorkspace(decRes.id);
      return { workspace };
    } catch (error) {
      console.error("Failed to load workspace:", error);
      throw redirect({ to: "/unauthorized" });
    }
  },
});

function RouteComponent() {
  const { setTheme, setColorMode } = useTheme();
  const { workspace } = useRouteContext({ from: "/$workspaceSlug" });

  useLayoutEffect(() => {
    setTheme(workspace?.color_theme ?? "default");
    setColorMode(numberToColorMode[workspace?.color_mode ?? 0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}
