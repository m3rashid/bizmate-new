import { For, Match, Switch } from 'solid-js';
import UserPlusIcon from 'lucide-solid/icons/user-plus';

import {
  useGetWorkspaceInvitesQuery,
  useAcceptOrRejectWorkspaceInviteMutation,
} from '@/api/workspace';
import { WorkspaceInvite } from '@/types/workspace';
import { PingLoader } from '@/components/ui/loaders';

export type WorkspaceInviteItemProps = {
  invite: WorkspaceInvite;
  // currentUserId: string;
  // currentWorkspaceId?: string;
};

function WorkspaceInviteItem(props: WorkspaceInviteItemProps) {
  const acceptRejectWsInvite = useAcceptOrRejectWorkspaceInviteMutation();

  return (
    <div class='mb-6 rounded-lg shadow-lg ring-2 ring-gray-100'>
      <div class='mb-2 p-2.5 text-sm font-semibold'>{props.invite.workspace_name}</div>
      <div class='flex w-full items-center rounded-lg'>
        <button
          disabled={acceptRejectWsInvite.isPending}
          class='flex-grow cursor-pointer rounded-bl-lg border-r-2 border-gray-200 p-2.5 text-center hover:bg-gray-200'
          onClick={() =>
            acceptRejectWsInvite.mutate({ workspaceId: props.invite.workspace_id, accepted: true })
          }
        >
          Accept
        </button>
        <button
          disabled={acceptRejectWsInvite.isPending}
          class='flex-grow cursor-pointer p-2.5 text-center hover:bg-gray-200'
          onClick={() =>
            acceptRejectWsInvite.mutate({ workspaceId: props.invite.workspace_id, accepted: false })
          }
        >
          Reject
        </button>

        {/* {hasPermission('workspace_invite', PERMISSION_DELETE) ? (
          <button
            disabled={revokeInvitePending}
            onClick={() => revokeInvite({ inviteId: invite.invite_id })}
            class='flex-grow cursor-pointer rounded-br-lg border-l-2 border-gray-200 p-2.5 text-center hover:bg-gray-200'
          >
            Revoke
          </button>
        ) : null} */}
      </div>
    </div>
  );
}

export function WorkspaceInvites() {
  const wsInvites = useGetWorkspaceInvitesQuery();
  return (
    <Switch>
      <Match when={wsInvites.isPending}>
        <PingLoader />
      </Match>

      <Match when={wsInvites.isSuccess && (!wsInvites.data || wsInvites.data.length === 0)}>
        <div class='w-fit h-fit cursor-not-allowed rounded-lg border-2 border-dashed border-gray-300 p-12 text-center sm:min-w-80 md:max-w-lg'>
          <UserPlusIcon class='mx-auto h-8 w-8 text-gray-400' />
          <span class='mt-2 block text-sm font-semibold text-gray-900'>No pending invites</span>
        </div>
      </Match>

      <Match when={wsInvites.isSuccess && wsInvites.data}>
        <div class='m-1 flex h-full max-h-[500px] min-w-72 items-center justify-center overflow-hidden overflow-x-hidden rounded-lg bg-white p-4 shadow-lg ring-2 ring-gray-100 hover:overflow-auto hover:ring-primary sm:min-w-96 md:max-w-lg'>
          <div class='min-w-72 flex-grow md:max-w-lg'>
            <div class='flex items-center justify-between'>
              <h2 class='mb-4 font-semibold'>Your invites</h2>
              {/* <Tooltip label='Users' /> */}
            </div>

            <For each={wsInvites.data}>{(invite) => <WorkspaceInviteItem invite={invite} />}</For>
          </div>
        </div>
      </Match>
    </Switch>
  );
}
