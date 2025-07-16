import { createFileRoute } from "@tanstack/react-router";

import { WorkspaceList } from "@/components/workspace/list";
import { CreateWorkspace } from "@/components/workspace/create";
import { WorkspaceInvites } from "@/components/workspace/invites";
import { PageContainer } from "@/components/layout/pageContainer";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageContainer>
      <h2 className="mt-2 mb-4 text-2xl font-bold">Choose Workspace</h2>
      <div className="flex flex-col justify-between gap-8 md:flex-row">
        <div className="flex flex-wrap items-center gap-4">
          <WorkspaceList />
          <CreateWorkspace />
        </div>

        <WorkspaceInvites />
      </div>
    </PageContainer>
  );
}
