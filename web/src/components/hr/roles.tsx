import type { ColumnDef } from "@tanstack/react-table";

import type { Role } from "@/types/user";
import { useGetAllRolesQuery } from "@/api/hr";
import { DataTable } from "@/components/ui/dataTable";

const roleColumns: ColumnDef<Role>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "description", header: "Description" },
];

export function RolesTable() {
  const { data: roles } = useGetAllRolesQuery();

  return <DataTable columns={roleColumns} data={roles?.docs ?? []} />;
}
