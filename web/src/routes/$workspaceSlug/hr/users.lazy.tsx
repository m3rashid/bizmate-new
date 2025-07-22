import { createLazyFileRoute } from "@tanstack/react-router";

import { permissions } from "@/api/permissions";
import { UsersTable } from "@/components/hr/users";
import { usePermission } from "@/hooks/usePermission";
import { Unauthorized } from "@/components/layout/notFound";

export const Route = createLazyFileRoute("/$workspaceSlug/hr/users")({
  component: RouteComponent,
});

function RouteComponent() {
  const { hasPermission } = usePermission();

  if (!hasPermission("user", permissions.PERMISSION_READ)) return <Unauthorized />;
  return <UsersTable />;
}
