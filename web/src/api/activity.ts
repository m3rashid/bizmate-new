import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/api/base";
import { queryKeys } from "@/api/client";
import type { PaginationResponse } from "@/lib/types";
import { useGetWorkspaceIdFromParams } from "@/hooks/usePermission";

export type Activity = {
  id: number;
  time: string;
  userEmail?: string;
  logLevel: number;
  workspaceId: number;
  objectType: string;
  code: string;
  data: Record<string, any>;
};

export function useGetWorkspaceActivityQuery(props: { page: number; limit: number }) {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useQuery({
    queryKey: [queryKeys.workspaceActivity, props.page, props.limit],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<PaginationResponse<Activity>>(`/api/activity/all?page=${props.page}&limit=${props.limit}`, {
        workspaceId,
      });
    },
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

export function useGetSingleUserActivity(userEmail: string, page: number, limit: number) {
  const workspaceId = useGetWorkspaceIdFromParams();

  return useQuery({
    queryKey: [queryKeys.userActivity, userEmail, page],
    queryFn: () => {
      if (!workspaceId) throw new Error("Workspace id is required");
      return apiClient<Activity[]>(`/api/activity/user/${userEmail}/all?page=${page}&limit=${limit}`, {
        workspaceId,
      });
    },
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}
