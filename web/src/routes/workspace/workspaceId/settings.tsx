import { useParams } from '@solidjs/router';

import { UpdateWorkspace } from '@/components/workspace/update';
import { PageContainer } from '@/components/global/pageContainer';

export default function WorkspaceSettings() {
  const params = useParams();

  return (
    <PageContainer>
      <h2>Workspace Settings: {params.workspaceSlug}</h2>
      <UpdateWorkspace />
    </PageContainer>
  );
}
