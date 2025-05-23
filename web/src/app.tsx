import { Toaster } from 'solid-sonner';
import { onMount, Show, Suspense } from 'solid-js';

import { AppRouter } from '@/router';
import { auth, checkAuth } from '@/stores/auth';
import { PageLoader } from '@/components/ui/loaders';

export function App() {
  onMount(checkAuth);

  return (
    <Show when={auth().isAuthenticated !== undefined} fallback={<PageLoader />}>
      <AppRouter />

      <Suspense>
        <Toaster position='top-center' />
      </Suspense>
    </Show>
  );
}
