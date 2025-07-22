import { createLazyFileRoute } from "@tanstack/react-router";

import { permissions } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { Unauthorized } from "@/components/layout/notFound";
import { ActivityLogTable } from "@/components/admin/activityLog";

export const Route = createLazyFileRoute("/$workspaceSlug/admin/activity-log")({
  component: RouteComponent,
});

function RouteComponent() {
  const { hasPermission } = usePermission();

  if (!hasPermission("activity", permissions.PERMISSION_READ)) return <Unauthorized />;
  return <ActivityLogTable />;
}
