import { useParams } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { object, string, optional, pipe, startsWith, length, type InferOutput } from "valibot";

import { apiClient } from "@/api/base";
import { parseUniqueSlug } from "@/lib/ids";
import { queryClient, queryKeys } from "@/api/client";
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

export function checkIfUserExistsInWorkspace(workspaceId: number) {
  return apiClient<Response>("/api/auth/check-user-workspace", { noJsonParse: true, workspaceId });
}

export function useCheckIfUserExistsInWorkspaceMutation() {
  return useMutation({
    mutationKey: ["check-user-workspace"],
    mutationFn: (data: { workspaceId: number }) => checkIfUserExistsInWorkspace(data.workspaceId),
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
  const params = useParams({ strict: false });

  return useMutation({
    mutationKey: [queryKeys.workspaces],
    mutationFn: (data: UpdateWorkspaceSettingsSchema) => {
      if (!params.workspaceSlug) throw new Error("Workspace slug is required");
      const res = parseUniqueSlug(params.workspaceSlug);

      return apiClient("/api/auth/update-workspace-settings", {
        method: "POST",
        body: data,
        noJsonParse: true,
        workspaceId: res?.id,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.workspaces] });
    },
  });
}
