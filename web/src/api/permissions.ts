import { useQuery } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";

import { apiClient } from "@/api/base";
import { parseUniqueSlug } from "@/lib/ids";

export const permissionObjectTypes = [
  "user",
  "workspace",
  "workspace_invite",
  "permission",
  "role",
  "form",
  "activity",
] as const;

export const PERMISSION_NONE = 1 << 0;
export const PERMISSION_READ = 1 << 1;
export const PERMISSION_CREATE = 1 << 2;
export const PERMISSION_UPDATE = 1 << 3;
export const PERMISSION_DELETE = 1 << 4;
export const PERMISSION_EXPORT = 1 << 5;
export const PERMISSION_ADMIN = 1 << 6;

export const permissionLevelNumbers = [
  PERMISSION_NONE,
  PERMISSION_READ,
  PERMISSION_CREATE,
  PERMISSION_UPDATE,
  PERMISSION_DELETE,
  PERMISSION_EXPORT,
  PERMISSION_ADMIN,
] as const;

export const permissionLevelNumberToStringMap = {
  [PERMISSION_NONE]: "none",
  [PERMISSION_READ]: "read",
  [PERMISSION_CREATE]: "create",
  [PERMISSION_UPDATE]: "update",
  [PERMISSION_DELETE]: "delete",
  [PERMISSION_EXPORT]: "export",
  [PERMISSION_ADMIN]: "admin",
} as const;

export const permissionLevelStringToNumberMap = {
  none: PERMISSION_NONE,
  read: PERMISSION_READ,
  create: PERMISSION_CREATE,
  update: PERMISSION_UPDATE,
  delete: PERMISSION_DELETE,
  export: PERMISSION_EXPORT,
  admin: PERMISSION_ADMIN,
} as const;

export type PermissionObjectType = (typeof permissionObjectTypes)[number];
export type PermissionLevel = (typeof permissionLevelNumbers)[number];

export type RolePermission = {
  object_type: PermissionObjectType;
  object_id?: number;
  user_id?: number;
  level: PermissionLevel;
};

export function useGetUserPermissions() {
  const params = useParams({ strict: false });
  return useQuery({
    queryKey: ["permissions"],
    queryFn: () => {
      if (!params.workspaceSlug) throw new Error("Workspace slug is required");
      const res = parseUniqueSlug(params.workspaceSlug);
      return apiClient<RolePermission[]>("/api/hr/all", { workspaceId: res?.id });
    },
  });
}
