import { useParams } from "@tanstack/react-router";

import {
  permissions,
  type PermissionLevel,
  useGetUserPermissions,
  type PermissionObjectType,
  type UserPermissions,
} from "@/api/permissions";
import type { RolePermission } from "@/types/permission";
import { parseUniqueSlug, uniqueIdPrefixes } from "@/lib/ids";

export function useGetWorkspaceIdFromParams() {
  const params = useParams({ strict: false });

  if (!params.workspaceSlug) return null;
  const res = parseUniqueSlug(params.workspaceSlug);

  if (res?.type !== uniqueIdPrefixes.workspace[1]) return null;
  return res.id;
}

export function checkPermission(allPermissions: UserPermissions, checkFor: Omit<RolePermission, "user_id">) {
  if (Object.keys(allPermissions).length === 0) return false;

  const isAdmin = allPermissions.workspace?.some((perm) => perm.level === permissions.PERMISSION_ADMIN);
  if (isAdmin) return true;

  const requiredObjectType = allPermissions[checkFor.object_type];
  if (!requiredObjectType || requiredObjectType.length === 0) return false;

  if (checkFor.object_id) {
    const requiredObject = requiredObjectType.find((perm) => perm.object_id === checkFor.object_id);
    if (requiredObject) return requiredObject.level >= checkFor.level;
  }

  return requiredObjectType.some((perm) => perm.level >= checkFor.level);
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
