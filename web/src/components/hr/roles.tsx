import { useParams } from "@solidjs/router";

import { PERMISSION_READ } from "@/api/permissions";
import { usePermissionStore } from "@/stores/permissions";
import { UnAuthorizedPage } from "@/components/ui/notFound";

export default function Roles() {
  const { hasPermission } = usePermissionStore();
  const params = useParams<{ workspaceSlug?: string }>();

  if (!hasPermission("role", PERMISSION_READ)) return <UnAuthorizedPage />;
  return <div>Roles: {params.workspaceSlug}</div>;
}
