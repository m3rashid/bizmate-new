import { useMutation, useQuery } from "@tanstack/react-query";
import { minLength, number, object, optional, pipe, string, type InferOutput } from "valibot";

import { apiClient } from "@/api/base";
import { queryClient, queryKeys } from "@/api/client";
import type { PaginationResponse } from "@/lib/types";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";

export type DriveNode = {
  id: number;
  name: string;
  size: number;
  url_path: string;
  type: "folder" | "file";
  file_type: string;
  deleted: boolean;
  parent_id: number;
  created_by: string;
  workspace_id: number;
  created_at: string;
};

export function useGetAllDriveNodesQuery(props: { parentId?: number; page: number; limit: number }) {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useQuery({
    queryKey: [queryKeys.driveNodes, props.parentId, props.page, props.limit],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace ID is required");
      return apiClient<PaginationResponse<DriveNode>>(
        "/api/drive/live/" + (props.parentId ?? "root") + `?limit=${props.limit}&offset=${props.page}`,
        { workspaceId },
      );
    },
  });
}

export function useGetAllTrashDriveNodesQuery(props: { parentId?: number; page: number; limit: number }) {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useQuery({
    queryKey: [queryKeys.driveNodes, "trash", props.page, props.limit],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace ID is required");
      return apiClient<PaginationResponse<DriveNode>>(
        "/api/drive/trash" + (props.parentId ?? "") + `?limit=${props.limit}&offset=${props.page}`,
        { workspaceId },
      );
    },
  });
}

export const createDriveSchema = object({
  name: pipe(string(), minLength(1, "Name is required")),
  parentId: optional(number("Parent ID is required")),
});

export type CreateDriveFolderNodeMutationData = InferOutput<typeof createDriveSchema>;

export function useCreateDriveFolderNodeMutation() {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useMutation({
    mutationFn: (data: CreateDriveFolderNodeMutationData) => {
      if (!workspaceId) throw new Error("Workspace ID is required");
      return apiClient<Response>("/api/drive/new-folder", {
        workspaceId,
        method: "POST",
        body: data,
        noJsonParse: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.driveNodes] });
    },
  });
}

export const deleteDriveSchema = object({
  id: number("ID is required"),
});

export type DeleteDriveNodeMutationData = InferOutput<typeof deleteDriveSchema>;

export function useDeleteDriveNodeMutation() {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useMutation({
    mutationFn: (data: DeleteDriveNodeMutationData) => {
      if (!workspaceId) throw new Error("Workspace ID is required");
      return apiClient<Response>("/api/drive/delete", {
        workspaceId,
        method: "POST",
        body: data,
        noJsonParse: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.driveNodes] });
    },
  });
}

export function useRestoreDriveNodeMutation() {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useMutation({
    mutationFn: (data: DeleteDriveNodeMutationData) => {
      if (!workspaceId) throw new Error("Workspace ID is required");
      return apiClient<Response>("/api/drive/restore", {
        workspaceId,
        method: "POST",
        body: data,
        noJsonParse: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.driveNodes] });
    },
  });
}
