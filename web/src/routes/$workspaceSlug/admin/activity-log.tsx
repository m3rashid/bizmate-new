import { createFileRoute, Outlet } from "@tanstack/react-router";

import { getPaginationQueryParamsBase } from "@/lib/utils";

export const Route = createFileRoute("/$workspaceSlug/admin/activity-log")({
  component: Outlet,
  validateSearch: getPaginationQueryParamsBase({ page: 1, limit: 15 }),
});
