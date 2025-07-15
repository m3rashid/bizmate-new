import { useEffect } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";

import type { User } from "@/types/user";
import { queryClient } from "@/api/client";
import { routeTree } from "@/routeTree.gen";
import { useAuthStore } from "@/hooks/useAuth";
import { NotFoundPage } from "@/components/layout/notFound";

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export interface RouterRootContext {
  user: User | null;
  isAuthenticated: boolean;
  queryClient: QueryClient;
}

const router = createRouter({
  routeTree,
  context: {} as RouterRootContext,
  defaultNotFoundComponent: NotFoundPage,
});

export function AppChildren() {
  const { isAuthenticated, user } = useAuthStore();

  // TODO: handle redirects and back-links
  useEffect(() => {
    const currentPathName = window.location.pathname;
    if (!isAuthenticated && !currentPathName.startsWith("/auth")) {
      window.location.href = `/auth/login?next=${currentPathName}`;
    }
  }, [isAuthenticated]);

  return (
    <RouterProvider
      router={router}
      context={{ isAuthenticated, user, queryClient } as RouterRootContext}
    />
  );
}
