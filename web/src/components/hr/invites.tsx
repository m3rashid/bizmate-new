import { useParams } from "@solidjs/router";

export default function Invites() {
  const params = useParams();

  return <div>Invites: {params.workspaceSlug}</div>;
}
