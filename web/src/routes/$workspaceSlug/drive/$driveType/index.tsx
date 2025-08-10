import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { getPaginationQueryParamsBase } from "@/lib/utils";
import { driveTypes, type DriveType } from "@/components/drive/ids";

export const Route = createFileRoute("/$workspaceSlug/drive/$driveType/")({
  component: Outlet,
  validateSearch: getPaginationQueryParamsBase({ page: 1, limit: 15 }),
  beforeLoad: (ctx) => {
    const { driveType, workspaceSlug } = ctx.params;
    if (!driveTypes.includes(driveType as DriveType)) {
      throw redirect({ to: "/$workspaceSlug", params: { workspaceSlug } });
    }
  },
});
