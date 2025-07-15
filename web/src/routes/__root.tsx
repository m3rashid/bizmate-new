import { lazy, Suspense } from "react";
import { createRootRoute, Outlet } from "@tanstack/react-router";

import { useAuthStore } from "@/hooks/useAuth";
import { SidebarProvider } from "@/components/ui/sidebar";
import { GlobalErrorPage } from "@/components/layout/error";

const SonnerToaster = lazy(() =>
  import("@/components/ui/sonner").then((mod) => ({ default: mod.SonnerToaster })),
);
const AppSidebar = lazy(() =>
  import("@/components/layout/appSidebar").then((mod) => ({ default: mod.AppSidebar })),
);

export const Route = createRootRoute({
  component: RootRoute,
  errorComponent: GlobalErrorPage,
});

function RootRoute() {
  const { isAuthenticated } = useAuthStore();

  return (
    <SidebarProvider>
      <Suspense fallback={null}>
        {isAuthenticated ? <AppSidebar /> : null}
        <SonnerToaster position="top-center" duration={5000} />
      </Suspense>

      <Outlet />
    </SidebarProvider>
  );
}
