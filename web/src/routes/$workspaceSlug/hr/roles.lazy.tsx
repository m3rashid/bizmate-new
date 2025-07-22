import { createLazyFileRoute } from "@tanstack/react-router";

import { permissions } from "@/api/permissions";
import { RolesTable } from "@/components/hr/roles";
import { usePermission } from "@/hooks/usePermission";
import { Unauthorized } from "@/components/layout/notFound";

export const Route = createLazyFileRoute("/$workspaceSlug/hr/roles")({
  component: RouteComponent,
});

function RouteComponent() {
  const { hasPermission } = usePermission();

  if (!hasPermission("role", permissions.PERMISSION_READ)) return <Unauthorized />;
  return <RolesTable />;
}
