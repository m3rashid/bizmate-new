import { auth } from '@/stores/auth';
import { createFileRoute, Outlet, redirect } from '@tanstack/solid-router';

export const Route = createFileRoute('/app/$workspaceId/')({
  component: Outlet,
  beforeLoad: () => {
    if (!auth().isAuthenticated) {
      throw redirect({ to: '/auth/login', search: { next: '/app' } });
    }
  },
});
