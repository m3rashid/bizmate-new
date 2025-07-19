import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/ui/dataTable";
import type { WorkspaceInvite } from "@/types/workspace";
import { useGetWorkspaceInvitesQuery } from "@/api/workspace";

const invitesTableColumns: ColumnDef<WorkspaceInvite>[] = [
  { accessorKey: "email", header: "Email" },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "createdAt", header: "Created At" },
];

export function InvitesTable() {
  const { data: invites } = useGetWorkspaceInvitesQuery();

  return <DataTable columns={invitesTableColumns} data={invites ?? []} />;
}
