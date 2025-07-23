import { useMutation, useQuery } from "@tanstack/react-query";

import { apiClient } from "@/api/base";
import { queryClient, queryKeys } from "@/api/client";
import type { Role, User } from "@/types/user";
import type { PaginationResponse } from "@/lib/types";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";
import { array, number, minLength, object, optional, pipe, string, minValue, type InferOutput } from "valibot";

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

export const createRoleSchema = object({
  name: pipe(string(), minLength(1, "Name is required")),
  description: optional(string()),
  permissions: array(
    object({
      object_type: pipe(string(), minLength(1, "Object type is required")),
      level: pipe(number(), minValue(1, "Level is required")),
      object_id: optional(number()),
      user_id: optional(number()),
    }),
  ),
});

export type CreateRole = InferOutput<typeof createRoleSchema>;

export function useCreateRoleMutation() {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useMutation({
    mutationFn: (role: CreateRole) => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<Role>("/api/hr/roles/create", {
        method: "POST",
        workspaceId,
        body: role,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.roles] });
    },
  });
}
