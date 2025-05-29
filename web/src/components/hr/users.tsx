import { useParams } from "@solidjs/router";

export default function Users() {
  const params = useParams();

  return <div>Users: {params.workspaceSlug}</div>;
}
