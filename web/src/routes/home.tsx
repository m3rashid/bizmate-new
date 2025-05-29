import { WorkspaceList } from "@/components/workspace/list";
import { CreateWorkspace } from "@/components/workspace/create";
import { PageContainer } from "@/components/global/pageContainer";
import { WorkspaceInvites } from "@/components/workspace/invites";

export default function Home() {
  return (
    <PageContainer>
      <h2 class="mt-4 mb-8 text-2xl font-bold px-2 sm:px-4">Choose Workspace</h2>
      <div class="flex flex-col justify-between gap-8 md:flex-row px-2 sm:px-4">
        <div class="flex flex-wrap items-center gap-4">
          <WorkspaceList />
          <CreateWorkspace />
        </div>

        <WorkspaceInvites />
      </div>
    </PageContainer>
  );
}
