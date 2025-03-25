import { Toaster } from 'solid-sonner';
import { onMount, Show, Suspense } from 'solid-js';

import { AppRouter } from '@/router';
import { auth, checkAuth } from '@/stores/auth';

export function App() {
  onMount(checkAuth);

  return (
    <Show when={auth().isAuthenticated !== undefined} fallback={<div>Loading ...</div>}>
      <AppRouter />

      <Suspense>
        <Toaster />
      </Suspense>
    </Show>
  );
}
