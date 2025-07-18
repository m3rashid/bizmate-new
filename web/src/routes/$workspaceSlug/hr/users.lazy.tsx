import { createLazyFileRoute } from "@tanstack/react-router";

import { UsersTable } from "@/components/hr/users";
import { PERMISSION_READ } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { Unauthorized } from "@/components/layout/notFound";

export const Route = createLazyFileRoute("/$workspaceSlug/hr/users")({
  component: RouteComponent,
});

function RouteComponent() {
  const { hasPermission } = usePermission();

  if (!hasPermission("user", PERMISSION_READ)) return <Unauthorized />;
  return <UsersTable />;
}
