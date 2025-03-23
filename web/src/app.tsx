import { Toaster } from 'solid-sonner';
import { onMount, Show, Suspense } from 'solid-js';

import { AppChildren } from './router';
import { auth, checkAuth } from './stores/auth';

export function App() {
  onMount(checkAuth);

  return (
    <Show when={auth().isAuthenticated !== undefined} fallback={<div>Loading ...</div>}>
      <AppChildren />

      <Suspense>
        <Toaster />
      </Suspense>
    </Show>
  );
}
