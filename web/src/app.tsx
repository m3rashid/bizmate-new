import { lazy, onMount, Show, Suspense } from "solid-js";

import { AppRouter } from "@/router";
import { ApiWrapper } from "@/api/client";
import { auth, checkAuth } from "@/stores/auth";
import { PageLoader } from "@/components/ui/loaders";

const ToasterContainer = lazy(() => import("@/components/ui/toast"));

export function App() {
  onMount(checkAuth);

  return (
    <ApiWrapper>
      <Show when={auth().isAuthenticated !== undefined} fallback={<PageLoader />}>
        <AppRouter />

        <Suspense>
          <ToasterContainer />
        </Suspense>
      </Show>
    </ApiWrapper>
  );
}
