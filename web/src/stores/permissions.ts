import { PERMISSION_ADMIN, RolePermission } from "@/api/permissions";

export function hasPermission(permissions: RolePermission[], check: { checkFor: Omit<RolePermission, "user_id"> }) {
  if (!permissions || permissions.length === 0) return false;
  for (let i = 0; i < permissions.length; i++) {
    if (permissions[i].object_type === "workspace" && permissions[i].level === PERMISSION_ADMIN) return true;

    if (
      permissions[i].object_type === check.checkFor.object_type &&
      (permissions[i].level & check.checkFor.level) === 0
    ) {
      return true;
    }
  }
  return false;
}
