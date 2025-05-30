import { useParams } from "@solidjs/router";

import { PageContainer } from "@/components/global/pageContainer";

export default function WorkspaceHome() {
  const params = useParams<{ workspaceSlug?: string }>();

  if (!params.workspaceSlug) {
    return (
      <PageContainer>
        <div class="p-2 sm:p-4">No workspace ID found</div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div class="p-2 sm:p-4">
        <h1 class="text-lg font-semibold">workspaceSlug: {params.workspaceSlug}</h1>
      </div>
    </PageContainer>
  );
}
