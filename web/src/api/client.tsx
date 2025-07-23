import type { PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

export const queryKeys = {
  users: "users",
  workspaces: "workspaces",
  workspaceInvites: "workspaceInvites",
  permissions: "permissions",
  roles: "roles",
  barePermissions: "barePermissions",
  workspaceActivity: "workspaceActivity",
  userActivity: "userActivity",
  driveNodes: "driveNodes",
} as const;

export function ApiProvider(props: Readonly<PropsWithChildren>) {
  return <QueryClientProvider client={queryClient}>{props.children}</QueryClientProvider>;
}
