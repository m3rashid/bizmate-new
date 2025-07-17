import { useQuery } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";

import { apiClient } from "@/api/base";
import { queryKeys } from "@/api/client";
import { parseUniqueSlug } from "@/lib/ids";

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

export function useGetWorkspaceActivityQuery(page: number, limit: number) {
  const params = useParams({ strict: false });

  return useQuery({
    queryKey: [queryKeys.workspaceActivity, page],
    queryFn: () => {
      if (!params.workspaceSlug) throw new Error("Workspace slug is required");
      const res = parseUniqueSlug(params.workspaceSlug);
      return apiClient<Activity[]>(`/api/activity/all?page=${page}&limit=${limit}`, { workspaceId: res?.id });
    },
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

export function useGetSingleUserActivity(userEmail: string, page: number, limit: number) {
  const params = useParams({ strict: false });

  return useQuery({
    queryKey: [queryKeys.userActivity, userEmail, page],
    queryFn: () => {
      if (!params.workspaceSlug) throw new Error("Workspace slug is required");
      const res = parseUniqueSlug(params.workspaceSlug);
      return apiClient<Activity[]>(`/api/activity/user/${userEmail}/all?page=${page}&limit=${limit}`, {
        workspaceId: res?.id,
      });
    },
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}
