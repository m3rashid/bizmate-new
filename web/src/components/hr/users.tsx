import { useParams } from "@solidjs/router";

import { PERMISSION_READ } from "@/api/permissions";
import { usePermissionStore } from "@/stores/permissions";
import { UnAuthorizedPage } from "@/components/ui/notFound";

export default function Users() {
  const { hasPermission } = usePermissionStore();
  const params = useParams<{ workspaceSlug?: string }>();

  if (!hasPermission("user", PERMISSION_READ)) return <UnAuthorizedPage />;
  return <div>Users: {params.workspaceSlug}</div>;
}
