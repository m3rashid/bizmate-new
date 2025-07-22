import { UserPlusIcon } from "lucide-react";

import {
  useGetWorkspaceInvitesQuery,
  useRevokeWorkspaceInviteMutation,
  useAcceptOrRejectWorkspaceInviteMutation,
} from "@/api/workspace";
import { permissions } from "@/api/permissions";
import { usePermission } from "@/hooks/usePermission";
import { PingLoader } from "@/components/layout/loaders";
import type { WorkspaceInvite } from "@/types/workspace";

function WorkspaceInviteItem(props: Readonly<{ invite: WorkspaceInvite }>) {
  const { hasPermission } = usePermission();
  const { isPending, mutate: acceptOrReject } = useAcceptOrRejectWorkspaceInviteMutation();
  const { isPending: revokeInvitePending, mutate: revokeInvite } = useRevokeWorkspaceInviteMutation();

  return (
    <div className="mb-6 rounded-lg shadow-lg ring-2 ring-gray-100">
      <div className="mb-2 p-2.5 text-sm font-semibold">{props.invite.workspace_name}</div>
      <div className="flex w-full items-center rounded-lg">
        <button
          disabled={isPending}
          className="flex-grow cursor-pointer rounded-bl-lg border-r-2 border-primary p-2.5 text-center hover:bg-primary/5"
          onClick={() => acceptOrReject({ workspaceId: props.invite.workspace_id, accepted: true })}
        >
          Accept
        </button>
        <button
          disabled={isPending}
          className="flex-grow cursor-pointer p-2.5 text-center hover:bg-primary/5"
          onClick={() => acceptOrReject({ workspaceId: props.invite.workspace_id, accepted: false })}
        >
          Reject
        </button>

        {hasPermission("workspace_invite", permissions.PERMISSION_DELETE) ? (
          <button
            disabled={revokeInvitePending}
            onClick={() => revokeInvite({ email: props.invite.email })}
            className="flex-grow cursor-pointer rounded-br-lg border-l-2 border-primary p-2.5 text-center hover:bg-primary/5"
          >
            Revoke
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function WorkspaceInvites() {
  const { data: workspaceIvites, isPending } = useGetWorkspaceInvitesQuery();

  if (isPending) return <PingLoader />;
  return (
    <>
      {workspaceIvites?.length === 0 ? (
        <div className="w-fit h-fit cursor-not-allowed rounded-lg border-2 border-dashed border-primary p-12 text-center sm:min-w-80 md:max-w-lg">
          <UserPlusIcon className="mx-auto h-8 w-8 text-primary" />
          <span className="mt-2 block text-sm font-semibold text-primary">No pending invites</span>
        </div>
      ) : (
        <div className="m-1 flex h-full max-h-[500px] min-w-72 items-center justify-center overflow-hidden overflow-x-hidden rounded-lg bg-primary/5 p-4 shadow-lg ring-2 ring-transparent hover:overflow-auto hover:ring-primary sm:min-w-96 md:max-w-lg">
          <div className="min-w-72 flex-grow md:max-w-lg">
            <div className="flex items-center justify-between">
              <h2 className="mb-4 font-semibold">Your invites</h2>
              {/* <Tooltip label='Users' /> */}
            </div>

            {workspaceIvites?.map((invite) => (
              <WorkspaceInviteItem key={invite.workspace_id} invite={invite} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
