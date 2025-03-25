import { useParams } from '@solidjs/router';

export default function WorkspaceHome() {
  const params = useParams();
  const workspaceId = params.workspaceId;

  if (!workspaceId) {
    return <div>No workspace ID found</div>;
  }

  return (
    <div>
      <h1>WorkspaceId</h1>
    </div>
  );
}
