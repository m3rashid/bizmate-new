import { PageContainer } from '@/components/global/pageContainer';
import { createLazyFileRoute, Outlet } from '@tanstack/solid-router';

export const Route = createLazyFileRoute('/app/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}
