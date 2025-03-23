import { AuthForm } from '@/components/auth/form';
import { createLazyFileRoute } from '@tanstack/solid-router';

export const Route = createLazyFileRoute('/auth/register')({
  component: RouteComponent,
});

function RouteComponent() {
  const search = Route.useSearch();

  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthForm next={(search as any).next || '/'} type='register' />
    </div>
  );
}
