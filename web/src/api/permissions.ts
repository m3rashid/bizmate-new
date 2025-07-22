import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/api/base";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";

export const permissionObjectTypes = [
  "user",
  "workspace",
  "workspace_invite",
  "permission",
  "role",
  "form",
  "activity",
] as const;

export const permissions = {
  PERMISSION_NONE: 1 << 0,
  PERMISSION_READ: 1 << 1,
  PERMISSION_CREATE: 1 << 2,
  PERMISSION_UPDATE: 1 << 3,
  PERMISSION_DELETE: 1 << 4,
  PERMISSION_EXPORT: 1 << 5,
  PERMISSION_ADMIN: 1 << 6,
} as const;

export const permissionLevelNumbers = [
  permissions.PERMISSION_NONE,
  permissions.PERMISSION_READ,
  permissions.PERMISSION_CREATE,
  permissions.PERMISSION_UPDATE,
  permissions.PERMISSION_DELETE,
  permissions.PERMISSION_EXPORT,
  permissions.PERMISSION_ADMIN,
] as const;

export const permissionLevelNumberToStringMap = {
  [permissions.PERMISSION_NONE]: "none",
  [permissions.PERMISSION_READ]: "read",
  [permissions.PERMISSION_CREATE]: "create",
  [permissions.PERMISSION_UPDATE]: "update",
  [permissions.PERMISSION_DELETE]: "delete",
  [permissions.PERMISSION_EXPORT]: "export",
  [permissions.PERMISSION_ADMIN]: "admin",
} as const;

export const permissionLevelStringToNumberMap = {
  none: permissions.PERMISSION_NONE,
  read: permissions.PERMISSION_READ,
  create: permissions.PERMISSION_CREATE,
  update: permissions.PERMISSION_UPDATE,
  delete: permissions.PERMISSION_DELETE,
  export: permissions.PERMISSION_EXPORT,
  admin: permissions.PERMISSION_ADMIN,
} as const;

export type PermissionObjectType = (typeof permissionObjectTypes)[number];
export type PermissionLevel = (typeof permissionLevelNumbers)[number];

export type UserPermissionObject = {
  object_id: number;
  level: number;
};

export type UserPermissions = Partial<Record<PermissionObjectType, UserPermissionObject[]>>;

export function useGetUserPermissions() {
  const workspaceId = useGetWorkspaceIdFromParams();
  return useQuery({
    queryKey: ["permissions"],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<UserPermissions>("/api/hr/all", { workspaceId });
    },
  });
}
