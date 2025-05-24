import { useParams } from '@solidjs/router';

export default function WorkspaceHome() {
  const params = useParams();
  const workspaceSlug = params.workspaceSlug;

  if (!workspaceSlug) {
    return <div>No workspace ID found</div>;
  }

  return (
    <div>
      <h1>workspaceSlug: {workspaceSlug}</h1>
    </div>
  );
}
