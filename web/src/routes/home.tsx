import { CreateWorkspace, WorkspaceList } from '@/components/workspaceCard';
import { PageContainer } from '@/components/global/pageContainer';

export default function Home() {
  return (
    <PageContainer>
      <h2 class='mt-4 mb-8 text-2xl font-bold'>Choose Workspace</h2>
      <div class='flex flex-col justify-between gap-8 md:flex-row'>
        <div class='flex flex-wrap items-center gap-4'>
          <WorkspaceList />
          <CreateWorkspace />
        </div>

        <div class='m-1 flex h-full max-h-[500px] min-w-72 items-center justify-center overflow-hidden overflow-x-hidden rounded-lg bg-white p-4 shadow-lg ring-2 ring-gray-100 hover:overflow-auto hover:ring-primary sm:min-w-96 md:max-w-lg'>
          {/* <WorkspaceInvites currentUserId={user?.userId} /> */}
        </div>
      </div>
    </PageContainer>
  );
}
