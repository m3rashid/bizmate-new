import { useParams } from "@solidjs/router";

import { PageLoader } from "@/components/ui/loaders";
import { hasPermission } from "@/stores/permissions";
import { UnAuthorizedPage } from "@/components/ui/notFound";
import { PERMISSION_READ, useGetUserPermissions } from "@/api/permissions";

export default function Roles() {
  const permQuery = useGetUserPermissions();
  const params = useParams<{ workspaceSlug?: string }>();

  return (
    <>
      {permQuery.isPending ? (
        <PageLoader />
      ) : permQuery.data &&
        !hasPermission(permQuery.data, { checkFor: { object_type: "role", level: PERMISSION_READ } }) ? (
        <UnAuthorizedPage />
      ) : (
        <div>Roles: {params.workspaceSlug}</div>
      )}
    </>
  );
}
