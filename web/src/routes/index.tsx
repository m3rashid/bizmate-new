import { PageContainer } from '@/components/global/pageContainer';
import { auth } from '@/stores/auth';
import { createFileRoute, redirect } from '@tanstack/solid-router';

export const Route = createFileRoute('/')({
  component: RouteComponent,
  beforeLoad: () => {
    if (!auth().isAuthenticated) throw redirect({ to: '/auth/login' });
  },
});

function RouteComponent() {
  return (
    <PageContainer>
      <h1>Route Component</h1>
      <h1>Route Component</h1>
      <h1>Route Component</h1>
      <h1>Route Component</h1>
      <h1>Route Component</h1>
      <h1>Route Component</h1>
      <h1>Route Component</h1>
    </PageContainer>
  );
}
