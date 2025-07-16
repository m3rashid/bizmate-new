import { lazy, Suspense } from "react";
import { createRootRoute, Outlet } from "@tanstack/react-router";

import { GlobalErrorPage } from "@/components/layout/error";

const Header = lazy(() => import("@/components/layout/header").then((mod) => ({ default: mod.Header })));
const SonnerToaster = lazy(() => import("@/components/ui/sonner").then((mod) => ({ default: mod.SonnerToaster })));

export const Route = createRootRoute({
  component: RootRoute,
  errorComponent: GlobalErrorPage,
});

function RootRoute() {
  return (
    <>
      <Suspense fallback={<header className="h-12 bg-gray-100" />}>
        <Header />
      </Suspense>

      <Outlet />

      <Suspense fallback={null}>
        <SonnerToaster position="top-center" duration={5000} />
      </Suspense>
    </>
  );
}
