import { JSXElement } from "solid-js";
import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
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
} as const;

export function ApiWrapper(props: Readonly<{ children: JSXElement }>) {
  return <QueryClientProvider client={queryClient}>{props.children}</QueryClientProvider>;
}
