import { For, Match, Switch } from "solid-js";

import { PingLoader } from "@/components/ui/loaders";
import { useGetWorkspacesQuery } from "@/api/workspace";
import { WorkspaceCard } from "@/components/workspace/card";

export function WorkspaceList() {
  const wsQuery = useGetWorkspacesQuery();

  return (
    <Switch>
      <Match when={wsQuery.isPending}>
        <div class="flex h-52 w-52 select-none items-center justify-center">
          <PingLoader class="mt-8 h-12 w-12 border-8" />
        </div>
      </Match>

      <Match when={wsQuery.isSuccess}>
        <For each={wsQuery.data}>{(ws) => <WorkspaceCard workspace={ws} />}</For>
      </Match>
    </Switch>
  );
}
