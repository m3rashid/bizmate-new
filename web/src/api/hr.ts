import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/api/base";
import { queryKeys } from "@/api/client";
import type { Role, User } from "@/types/user";
import type { PaginationResponse } from "@/lib/types";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";

export function useGetAllUsersQuery(props: { page: number; limit: number }) {
  const workspaceId = useGetWorkspaceIdFromParams();
  return useQuery({
    queryKey: [queryKeys.users, props.page, props.limit],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<PaginationResponse<User>>(`/api/hr/users/all?page=${props.page}&limit=${props.limit}`, {
        workspaceId,
      });
    },
  });
}

export function useGetAllRolesQuery(props: { page: number; limit: number }) {
  const workspaceId = useGetWorkspaceIdFromParams();
  return useQuery({
    queryKey: [queryKeys.roles, props.page, props.limit],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<PaginationResponse<Role>>(`/api/hr/roles/all?page=${props.page}&limit=${props.limit}`, {
        workspaceId,
      });
    },
  });
}
