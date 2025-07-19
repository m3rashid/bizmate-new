import type { ColumnDef } from "@tanstack/react-table";

import type { Role } from "@/types/user";
import { useGetAllRolesQuery } from "@/api/hr";
import { PaginatedDataTable } from "@/components/ui/paginatedDataTable";

const roleColumns: ColumnDef<Role>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "description", header: "Description" },
];

export function RolesTable() {
  return (
    <PaginatedDataTable
      title="Roles"
      columns={roleColumns}
      apiQuery={useGetAllRolesQuery}
      description="View all roles for the workspace"
    />
  );
}
