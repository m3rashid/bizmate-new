import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/$workspaceSlug/hr/")({
  beforeLoad: (ctx) => {
    throw redirect({ to: "/$workspaceSlug/hr/users", params: { workspaceSlug: ctx.params.workspaceSlug } });
  },
});
