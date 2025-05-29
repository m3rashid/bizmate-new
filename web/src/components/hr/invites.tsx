import { useParams } from "@solidjs/router";

import { PageLoader } from "@/components/ui/loaders";
import { hasPermission } from "@/stores/permissions";
import { UnAuthorizedPage } from "@/components/ui/notFound";
import { PERMISSION_READ, useGetUserPermissions } from "@/api/permissions";

export default function Invites() {
  const permQuery = useGetUserPermissions();
  const params = useParams<{ workspaceSlug?: string }>();

  return (
    <>
      {permQuery.isPending ? (
        <PageLoader />
      ) : permQuery.data &&
        !hasPermission(permQuery.data, { checkFor: { object_type: "workspace_invite", level: PERMISSION_READ } }) ? (
        <UnAuthorizedPage />
      ) : (
        <div>Invites: {params.workspaceSlug}</div>
      )}
    </>
  );
}
