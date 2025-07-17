import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/api/base";
import { queryKeys } from "@/api/client";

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
  return useQuery({
    queryKey: [queryKeys.workspaceActivity, page],
    queryFn: () => apiClient<Activity[]>(`/api/activity/all?page=${page}&limit=${limit}`),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}

export function useGetSingleUserActivity(userEmail: string, page: number, limit: number) {
  return useQuery({
    queryKey: [queryKeys.userActivity, userEmail, page],
    queryFn: () => apiClient<Activity[]>(`/api/activity/user/${userEmail}/all?page=${page}&limit=${limit}`),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}
