import { PageContainer } from '@/components/global/pageContainer';
import { createLazyFileRoute } from '@tanstack/solid-router';

export const Route = createLazyFileRoute('/app/$workspaceId/')({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();

  return (
    <PageContainer>
      <h2>Hello {params().workspaceId}</h2>
    </PageContainer>
  );
}
