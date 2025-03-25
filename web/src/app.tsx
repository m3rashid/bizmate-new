import { Toaster } from 'solid-sonner';
import { onMount, Show, Suspense } from 'solid-js';
import { createRouter, RouterProvider } from '@tanstack/solid-router';

import { routeTree } from './routeTree.gen';
import { auth, checkAuth } from './stores/auth';

export const router = createRouter({ routeTree, defaultViewTransition: true });

export function App() {
  onMount(checkAuth);

  return (
    <Show when={auth().isAuthenticated !== undefined} fallback={<div>Loading ...</div>}>
      <RouterProvider router={router} />

      <Suspense>
        <Toaster />
      </Suspense>
    </Show>
  );
}
