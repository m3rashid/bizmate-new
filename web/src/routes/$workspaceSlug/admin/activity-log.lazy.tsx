import { createLazyFileRoute } from "@tanstack/react-router";

import { PERMISSION_READ } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { Unauthorized } from "@/components/layout/notFound";
import { PageContainer } from "@/components/layout/pageContainer";
import { ActivityLogTable } from "@/components/admin/activityLog";

export const Route = createLazyFileRoute("/$workspaceSlug/admin/activity-log")({
  component: RouteComponent,
});

function RouteComponent() {
  const { hasPermission } = usePermission();

  if (!hasPermission("activity", PERMISSION_READ)) return <Unauthorized />;
  return (
    <PageContainer>
      <ActivityLogTable />
    </PageContainer>
  );
}
