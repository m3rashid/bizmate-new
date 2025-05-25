import { JSXElement } from 'solid-js';
import { QueryClient, QueryClientProvider } from '@tanstack/solid-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

export const queryKeys = {
  users: 'users',
  workspaces: 'workspaces',
  workspaceInvites: 'workspaceInvites',
  permissions: 'permissions',
  roles: 'roles',
  barePermissions: 'barePermissions',
  userActivity: 'userActivity',
  workspaceActivity: 'workspaceActivity',
  workspaceDashboard: 'workspaceDashboard',
} as const;

export function GlobalApiWrapper(props: Readonly<{ children: JSXElement }>) {
  return <QueryClientProvider client={queryClient}>{props.children}</QueryClientProvider>;
}
