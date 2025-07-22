import { createLazyFileRoute, Navigate, useParams } from "@tanstack/react-router";

import { permissions } from "@/api/permissions";
import { useGetWorkspacesQuery } from "@/api/workspace";
import { Unauthorized } from "@/components/layout/notFound";
import { CreateUpdateWorkspace } from "@/components/workspace/create";
import { useGetWorkspaceIdFromParams, usePermission } from "@/hooks/usePermission";

export const Route = createLazyFileRoute("/$workspaceSlug/admin/settings")({
  component: RouteComponent,
});

function RouteComponent() {
  const { workspaceSlug } = useParams({ from: "/$workspaceSlug/admin/settings" });
  const workspaceId = useGetWorkspaceIdFromParams();
  const { data: workspaces } = useGetWorkspacesQuery();
  const { hasPermission } = usePermission();

  if (!workspaceId) return <Navigate to="/" />;

  const currentWorkspace = workspaces?.find((workspace) => workspace.id === workspaceId);
  if (!currentWorkspace) return <Navigate to="/$workspaceSlug" params={{ workspaceSlug }} />;

  if (!hasPermission("workspace", permissions.PERMISSION_UPDATE)) return <Unauthorized />;
  return (
    <>
      <h2 className="mt-2 mb-4 text-2xl font-bold">Workspace Settings</h2>
      <CreateUpdateWorkspace workspace={currentWorkspace} />
    </>
  );
}
