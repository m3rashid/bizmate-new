import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/api/base";
import type { Role, User } from "@/types/user";
import type { PaginationResponse } from "@/lib/types";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";

export function useGetAllUsersQuery() {
  const workspaceId = useGetWorkspaceIdFromParams();
  return useQuery({
    queryKey: ["users"],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<PaginationResponse<User>>("/api/hr/users/all", { workspaceId });
    },
  });
}

export function useGetAllRolesQuery() {
  const workspaceId = useGetWorkspaceIdFromParams();
  return useQuery({
    queryKey: ["roles"],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<PaginationResponse<Role>>("/api/hr/roles/all", { workspaceId });
    },
  });
}
