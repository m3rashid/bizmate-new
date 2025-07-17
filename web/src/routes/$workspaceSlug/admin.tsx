import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { type RouterRootContext } from "@/router";

export const Route = createFileRoute("/$workspaceSlug/admin")({
  component: Outlet,
  beforeLoad: (ctx) => {
    const context = ctx.context as RouterRootContext;
    if (!context.isAuthenticated) throw redirect({ to: "/auth/login", search: { next: ctx.location.pathname } });
  },
});
