import { createLazyFileRoute } from "@tanstack/react-router";

import { permissions } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { InvitesTable } from "@/components/hr/invites";
import { Unauthorized } from "@/components/layout/notFound";

export const Route = createLazyFileRoute("/$workspaceSlug/hr/invites")({
  component: RouteComponent,
});

function RouteComponent() {
  const { hasPermission } = usePermission();

  if (!hasPermission("workspace_invite", permissions.PERMISSION_READ)) return <Unauthorized />;
  return <InvitesTable />;
}
