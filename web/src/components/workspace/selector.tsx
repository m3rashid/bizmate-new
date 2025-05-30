import { For, Match, Switch } from "solid-js";
import { useLocation, useNavigate, useParams } from "@solidjs/router";

import { Workspace } from "@/types/workspace";
import { useGetWorkspacesQuery } from "@/api/workspace";

export function WorkspaceSelector() {
  const wsQuery = useGetWorkspacesQuery();

  return (
    <Switch>
      <Match when={wsQuery.isSuccess && (wsQuery.data || []).length > 1}>
        <WorkspaceSelectorRenderer wss={wsQuery.data as Workspace[]} />
      </Match>
    </Switch>
  );
}

function WorkspaceSelectorRenderer(props: Readonly<{ wss: Workspace[] }>) {
  const params = useParams<{ workspaceSlug?: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  function onOptionChange(e: Event & { target: HTMLSelectElement }) {
    const nextPath = location.pathname.replace(`/${params.workspaceSlug}`, `/${e.target.value}`);
    navigate(nextPath, { replace: true });
  }

  const currentWs = props.wss.find((ws) => ws.id === params.workspaceSlug);
  if (!params.workspaceSlug || !currentWs) return null;

  return (
    <select
      title="Change Workspace"
      value={currentWs.id}
      onChange={onOptionChange}
      class="border border-gray-300 rounded-md px-3 py-1 outline-0 select-none"
    >
      <For each={props.wss}>{(ws) => <option value={ws.id}>{ws.name}</option>}</For>
    </select>
  );
}
