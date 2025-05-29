import { useMutation, useQuery } from "@tanstack/solid-query";

import { apiClient } from "@/api/base";
import { queryClient, queryKeys } from "@/api/client";
import { Workspace, CreateWorkspaceData, WorkspaceInvite } from "@/types/workspace";

export function useGetWorkspacesQuery() {
  return useQuery(() => ({
    queryKey: [queryKeys.workspaces],
    queryFn: () => apiClient<Workspace[]>("/api/auth/user-workspaces", { notIncludeWorkspace: false }),
  }));
}

export function useCreateWorkspaceMutation() {
  return useMutation(() => ({
    mutationKey: [queryKeys.workspaces],
    mutationFn: (data: CreateWorkspaceData) =>
      apiClient("/api/auth/create-workspace", {
        method: "POST",
        body: data,
        noJsonParse: true,
        notIncludeWorkspace: false,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.workspaces] });
    },
  }));
}

export function useGetWorkspaceInvitesQuery() {
  return useQuery(() => ({
    queryKey: [queryKeys.workspaceInvites],
    queryFn: () => apiClient<WorkspaceInvite[]>("/api/auth/workspace-invites", { notIncludeWorkspace: false }),
  }));
}

export function useAcceptOrRejectWorkspaceInviteMutation() {
  return useMutation(() => ({
    mutationKey: [queryKeys.workspaceInvites],
    mutationFn: async (data: { accepted: boolean; workspaceId: string }) => {
      const res = await apiClient("/api/auth/accept-reject-workspace-invite", {
        body: data,
        notIncludeWorkspace: false,
      });
      console.log(res);
    },
  }));
}
