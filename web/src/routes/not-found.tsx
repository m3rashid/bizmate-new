import { createFileRoute } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/layout/notFound";
import { PageContainer } from "@/components/layout/pageContainer";

export const Route = createFileRoute("/not-found")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageContainer>
      <NotFoundPage />
    </PageContainer>
  );
}
