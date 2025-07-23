import { type ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import type { UseQueryResult } from "@tanstack/react-query";
import { useNavigate, useSearch } from "@tanstack/react-router";

import { cn } from "@/lib/utils";
import { DataTable } from "@/components/ui/dataTable";
import type { PaginationResponse } from "@/lib/types";
import { DefaultEmptyState } from "@/components/ui/empty";
import { NotFoundPage } from "@/components/layout/notFound";
import { SkeletonTable } from "@/components/layout/loaders";
import { BottomPagination } from "@/components/ui/bottomPagination";
import { DataListHeader, type DataListHeaderProps } from "@/components/ui/dataListHeader";

type PaginatedDataTableProps<TData extends { id: number | string }, TValue> = Omit<
  DataListHeaderProps,
  "isFetching" | "refetch"
> & {
  columns: ColumnDef<TData, TValue>[];
  apiQuery: (props: { page: number; limit: number }) => UseQueryResult<PaginationResponse<TData> | null | undefined>;
  rootClassName?: string;
  tableRootClassName?: string;
  emptyState?: ReactNode;
};

export function PaginatedDataTable<TData extends { id: number | string }, TValue>(
  props: Readonly<PaginatedDataTableProps<TData, TValue>>,
) {
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false });

  const {
    refetch,
    isPending,
    isFetching,
    data: paginationData,
  } = props.apiQuery({ page: searchParams.page ?? 1, limit: searchParams.limit ?? 10 });

  function handlePrevious() {
    if (paginationData?.hasPreviousPage) {
      navigate({ to: ".", search: { page: searchParams.page ?? 1 - 1, limit: searchParams.limit ?? 10 } });
    }
  }

  function handleNext() {
    if (paginationData?.hasNextPage) {
      navigate({ to: ".", search: { page: searchParams.page ?? 1 + 1, limit: searchParams.limit ?? 10 } });
    }
  }

  if (isPending) return <SkeletonTable contentLength={10} />;
  if (!paginationData) return <NotFoundPage />;
  return (
    <div className={cn("h-full w-full", props.rootClassName)}>
      <DataListHeader
        title={props.title}
        description={props.description}
        addButtonLink={props.addButtonLink}
        addButtonProps={props.addButtonProps}
        defaultEmptyStateName={props.defaultEmptyStateName}
        isFetching={isPending || isFetching}
        refetch={refetch}
      />

      <div className={cn("flow-root min-h-72 overflow-x-auto overflow-y-hidden", props.tableRootClassName)}>
        {paginationData.docs.length === 0 ? (
          <DefaultEmptyState
            defaultEmptyStateName={props.defaultEmptyStateName}
            addButtonLink={props.addButtonLink}
            addButtonProps={props.addButtonProps}
            title={props.title}
            emptyState={props.emptyState}
          />
        ) : (
          <DataTable columns={props.columns} data={paginationData?.docs ?? []} />
        )}
      </div>

      <BottomPagination
        onNextClick={handleNext}
        onPreviousClick={handlePrevious}
        page={searchParams.page ?? 1}
        limit={searchParams.limit ?? 10}
        count={paginationData?.count ?? 0}
        hasNextPage={paginationData?.hasNextPage ?? false}
        hasPreviousPage={paginationData?.hasPreviousPage ?? true}
        onLimitChange={(val) => navigate({ to: ".", search: { limit: val, page: searchParams.page ?? 1 } })}
      />
    </div>
  );
}
