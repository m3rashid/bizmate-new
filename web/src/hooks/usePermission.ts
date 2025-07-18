import { useParams } from "@tanstack/react-router";

import {
  PERMISSION_ADMIN,
  type RolePermission,
  type PermissionLevel,
  useGetUserPermissions,
  type PermissionObjectType,
} from "@/api/permissions";
import { parseUniqueSlug, uniqueIdPrefixes } from "@/lib/ids";

export function useGetWorkspaceIdFromParams() {
  const params = useParams({ strict: false });

  if (!params.workspaceSlug) return null;
  const res = parseUniqueSlug(params.workspaceSlug);

  if (res?.type !== uniqueIdPrefixes.workspace[1]) return null;
  return res.id;
}

export function checkPermission(permissions: RolePermission[], checkFor: Omit<RolePermission, "user_id">) {
  if (!permissions || permissions.length === 0) return false;
  for (const permission of permissions) {
    if (permission.object_type === "workspace" && permission.level === PERMISSION_ADMIN) return true;
    if (permission.object_type === checkFor.object_type && (permission.level & checkFor.level) === 0) return true;
    return false;
  }
}

export function usePermission() {
  const { data: permissions } = useGetUserPermissions();

  function hasPermission(object_type: PermissionObjectType, level: PermissionLevel, object_id?: number) {
    if (!permissions) return false;
    return checkPermission(permissions, { object_type, level, object_id });
  }

  return {
    permissions,
    hasPermission,
  };
}
