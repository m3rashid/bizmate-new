import {
  PERMISSION_ADMIN,
  PermissionLevel,
  PermissionObjectType,
  RolePermission,
  useGetUserPermissions,
} from "@/api/permissions";

export function checkPermission(permissions: RolePermission[], checkFor: Omit<RolePermission, "user_id">) {
  if (!permissions || permissions.length === 0) return false;
  for (let i = 0; i < permissions.length; i++) {
    if (permissions[i].object_type === "workspace" && permissions[i].level === PERMISSION_ADMIN) return true;
    if (permissions[i].object_type === checkFor.object_type && (permissions[i].level & checkFor.level) === 0) {
      return true;
    }
  }
  return false;
}

export function usePermissionStore() {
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
