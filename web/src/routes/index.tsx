import { createFileRoute, redirect } from "@tanstack/react-router";

import type { RouterRootContext } from "@/router";
import { WorkspaceList } from "@/components/workspace/list";
import { CreateUpdateWorkspace } from "@/components/workspace/create";
import { WorkspaceInvites } from "@/components/workspace/invites";
import { PageContainer } from "@/components/layout/pageContainer";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  beforeLoad: (ctx) => {
    const context = ctx.context as RouterRootContext;
    if (!context.isAuthenticated) throw redirect({ to: "/auth/login", search: { next: "/" } });
  },
});

function RouteComponent() {
  return (
    <PageContainer>
      <h2 className="mt-2 mb-4 text-2xl font-bold">Choose Workspace</h2>
      <div className="flex flex-col justify-between gap-8 md:flex-row">
        <div className="flex flex-wrap items-center gap-4">
          <WorkspaceList />
          <CreateUpdateWorkspace />
        </div>

        <WorkspaceInvites />
      </div>
    </PageContainer>
  );
}
