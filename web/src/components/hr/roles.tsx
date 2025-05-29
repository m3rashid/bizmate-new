import { useParams } from "@solidjs/router";

export default function Roles() {
  const params = useParams();

  return <div>Roles: {params.workspaceSlug}</div>;
}
