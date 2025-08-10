import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/$workspaceSlug/drive/")({
  component: Outlet,
  beforeLoad: (ctx) => {
    throw redirect({
      to: "/$workspaceSlug/drive/live",
      params: { workspaceSlug: ctx.params.workspaceSlug },
      search: ctx.search,
    });
  },
});
