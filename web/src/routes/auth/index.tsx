import { z } from 'zod';
import { createFileRoute, Outlet, redirect } from '@tanstack/solid-router';

import { auth } from '@/stores/auth';

const searchSchema = z.object({
  next: z.string().startsWith('/').optional(),
});

export const Route = createFileRoute('/auth/')({
  component: Outlet,
  validateSearch: searchSchema,
  beforeLoad: (ctx) => {
    if (auth().isAuthenticated) throw redirect({ to: ctx.search.next || '/' });
    throw redirect({ to: '/auth/login', search: { next: ctx.search.next } });
  },
});
