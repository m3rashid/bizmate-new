import { lazy, Suspense } from "react";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import { GlobalErrorPage } from "@/components/layout/error";

const Header = lazy(() => import("@/components/layout/header").then((mod) => ({ default: mod.Header })));
const SonnerToaster = lazy(() => import("@/components/ui/sonner").then((mod) => ({ default: mod.SonnerToaster })));
const Feedback = lazy(() => import("@/components/layout/feedback").then((mod) => ({ default: mod.Feedback })));

export const Route = createRootRoute({
  component: RootRoute,
  errorComponent: GlobalErrorPage,
});

function RootRoute() {
  return (
    <>
      <Suspense fallback={<header className="h-12 bg-background" />}>
        <Header />
      </Suspense>

      <Outlet />

      <Suspense fallback={null}>
        <div className="fixed bottom-4 right-4 z-[9999]">
          <Feedback />
        </div>

        <SonnerToaster position="top-center" duration={5000} />
        <TanStackRouterDevtools position="bottom-left" />
      </Suspense>
    </>
  );
}
