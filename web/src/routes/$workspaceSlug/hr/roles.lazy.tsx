import { createLazyFileRoute } from "@tanstack/react-router";

import { RolesTable } from "@/components/hr/roles";
import { PERMISSION_READ } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { Unauthorized } from "@/components/layout/notFound";

export const Route = createLazyFileRoute("/$workspaceSlug/hr/roles")({
  component: RouteComponent,
});

function RouteComponent() {
  const { hasPermission } = usePermission();

  if (!hasPermission("role", PERMISSION_READ)) return <Unauthorized />;
  return <RolesTable />;
}
