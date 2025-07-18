import { createFileRoute } from "@tanstack/react-router";

import { Unauthorized } from "@/components/layout/notFound";
import { PageContainer } from "@/components/layout/pageContainer";

export const Route = createFileRoute("/unauthorized")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageContainer>
      <Unauthorized
        title="Unauthorized"
        className="h-full min-h-[80vh]"
        message="You are not authorized to access this page"
      />
    </PageContainer>
  );
}
