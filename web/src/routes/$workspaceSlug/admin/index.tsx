import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/$workspaceSlug/admin/")({
  beforeLoad: (ctx) => {
    throw redirect({ to: "/$workspaceSlug/admin/settings", params: ctx.params });
  },
});
