import { useMutation, useQuery } from "@tanstack/react-query";
import { object, string, optional, pipe, startsWith, length, type InferOutput } from "valibot";

import { apiClient } from "@/api/base";
import { queryClient, queryKeys } from "@/api/client";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";
import type { Workspace, CreateWorkspaceData, WorkspaceInvite } from "@/types/workspace";

export function useGetWorkspacesQuery() {
  return useQuery({
    queryKey: [queryKeys.workspaces],
    queryFn: () => apiClient<Workspace[]>("/api/auth/user-workspaces"),
  });
}

export function useCreateWorkspaceMutation() {
  return useMutation({
    mutationKey: [queryKeys.workspaces],
    mutationFn: (data: CreateWorkspaceData) => {
      return apiClient("/api/auth/create-workspace", {
        method: "POST",
        body: data,
        noJsonParse: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.workspaces] });
    },
  });
}

export function useUpdateWorkspaceMutation() {
  return useMutation({
    mutationKey: [queryKeys.workspaces],
    mutationFn: (data: CreateWorkspaceData & { workspaceId: number }) => {
      return apiClient("/api/auth/update-workspace", {
        method: "POST",
        body: data,
        noJsonParse: true,
        workspaceId: data.workspaceId,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.workspaces] });
    },
  });
}

export function useGetWorkspaceInvitesQuery() {
  return useQuery({
    queryKey: [queryKeys.workspaceInvites],
    queryFn: () => apiClient<WorkspaceInvite[]>("/api/auth/workspace-invites"),
  });
}

export function useAcceptOrRejectWorkspaceInviteMutation() {
  return useMutation({
    mutationKey: [queryKeys.workspaceInvites],
    mutationFn: async (data: { accepted: boolean; workspaceId: string }) => {
      const res = await apiClient("/api/auth/accept-reject-workspace-invite", { body: data });
      console.log(res);
    },
  });
}

export function useRevokeWorkspaceInviteMutation() {
  return useMutation({
    mutationKey: [queryKeys.workspaceInvites],
    mutationFn: (data: { email: string }) => apiClient("/api/auth/revoke-workspace-invite", { body: data }),
  });
}

const checkWorkspaceQueryKey = ["check-user-workspace"];

export function getCurrentWorkspace(workspaceId: number) {
  return queryClient.ensureQueryData({
    queryKey: checkWorkspaceQueryKey,
    queryFn: () => apiClient<Workspace>("/api/auth/check-user-workspace", { workspaceId }),
  });
}

export function useCheckIfUserExistsInWorkspaceMutation() {
  return useMutation({
    mutationKey: checkWorkspaceQueryKey,
    mutationFn: (data: { workspaceId: number }) => getCurrentWorkspace(data.workspaceId),
  });
}

export const updateWorkspaceSettingsSchema = object({
  name: string("Name is required"),
  color: pipe(
    string("Color is required"),
    startsWith("#", "Color must be a hex color"),
    length(7, "Color must be a hex color"),
  ),
  description: optional(string()),
});
export type UpdateWorkspaceSettingsSchema = InferOutput<typeof updateWorkspaceSettingsSchema>;

export function useUpdateWorkspaceSettingsMutation() {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useMutation({
    mutationKey: [queryKeys.workspaces],
    mutationFn: (data: UpdateWorkspaceSettingsSchema) => {
      if (!workspaceId) throw new Error("Workspace id is required");

      return apiClient("/api/auth/update-workspace-settings", {
        method: "POST",
        body: data,
        noJsonParse: true,
        workspaceId,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.workspaces] });
    },
  });
}
