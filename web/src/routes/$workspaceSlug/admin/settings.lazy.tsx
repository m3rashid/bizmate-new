import { createLazyFileRoute } from "@tanstack/react-router";

import { PageContainer } from "@/components/layout/pageContainer";

export const Route = createLazyFileRoute("/$workspaceSlug/admin/settings")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageContainer>
      <div>Hello "/$workspaceSlug/admin/settings"!</div>
    </PageContainer>
  );
}
