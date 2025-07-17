import { Link } from "@tanstack/react-router";

import { generateUniqueSlug } from "@/lib/ids";
import type { Workspace } from "@/types/workspace";
import { useGetWorkspacesQuery } from "@/api/workspace";
import { PingLoader } from "@/components/layout/loaders";

function WorkspaceCardBg(props: Readonly<{ color: string }>) {
  if (!props.color?.startsWith("#")) return null;
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 400" className="absolute rounded-lg">
      <rect fill="#fff" width="400" height="400" />
      <g fillOpacity={1}>
        <circle fill={props.color} opacity={0.1} cx="0" cy="400" r="400" />
        <circle fill={props.color} opacity={0.2} cx="0" cy="400" r="300" />
        <circle fill={props.color} opacity={0.3} cx="0" cy="400" r="200" />
        <circle fill={props.color} opacity={0.4} cx="0" cy="400" r="100" />
      </g>
    </svg>
  );
}

function WorkspaceCard(props: Readonly<{ workspace: Workspace }>) {
  return (
    <Link
      replace
      to="/$workspaceSlug"
      params={{ workspaceSlug: generateUniqueSlug("workspace", props.workspace.id) }}
      className="relative flex h-52 w-52 cursor-pointer select-none items-center justify-center overflow-hidden rounded-lg bg-white p-2.5 shadow-lg ring-2 ring-gray-100 hover:ring-primary"
    >
      <WorkspaceCardBg color={props.workspace.color} />
      <h3 className="z-50 text-center font-semibold">{props.workspace.name}</h3>
    </Link>
  );
}

export function WorkspaceList() {
  const { data: workspaces, isPending } = useGetWorkspacesQuery();

  if (isPending) {
    return;
  }

  return (
    <>
      {isPending ? (
        <div className="flex h-52 w-52 select-none items-center justify-center">
          <PingLoader className="mt-8 h-12 w-12 border-8" />
        </div>
      ) : (
        workspaces?.map((workspace) => <WorkspaceCard key={workspace.id} workspace={workspace} />)
      )}
    </>
  );
}
