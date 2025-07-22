import type { PermissionLevel, PermissionObjectType } from "@/api/permissions";

export type RolePermission = {
  object_type: PermissionObjectType;
  object_id?: number;
  user_id?: number;
  level: PermissionLevel;
};
