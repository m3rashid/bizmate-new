import { auth } from '@/stores/auth';
import { createFileRoute, Outlet, redirect } from '@tanstack/solid-router';

export const Route = createFileRoute('/auth/register')({
  component: Outlet,
  beforeLoad: (ctx) => {
    if (auth().isAuthenticated) throw redirect({ to: (ctx.search as any).next || '/' });
  },
});
