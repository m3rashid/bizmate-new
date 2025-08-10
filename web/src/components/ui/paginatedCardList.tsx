import { type FC, type ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { useNavigate, useSearch } from "@tanstack/react-router";

import { cn } from "@/lib/utils";
import type { PaginationResponse } from "@/lib/types";
import { DefaultEmptyState } from "@/components/ui/empty";
import { NotFoundPage } from "@/components/layout/notFound";
import { SkeletonCardList } from "@/components/layout/loaders";
import { BottomPagination } from "@/components/ui/bottomPagination";
import { DataListHeader, type DataListHeaderProps } from "@/components/ui/dataListHeader";

type PaginatedCardListProps<
  TData extends { id: string | number },
  ApiProps = Record<string, any>,
  RenderCardProps = Record<string, any>,
> = Omit<DataListHeaderProps, "isFetching" | "refetch"> & {
  apiProps?: ApiProps;
  apiQuery: (
    props: { page: number; limit: number } & ApiProps,
  ) => UseQueryResult<PaginationResponse<TData> | null | undefined>;
  RenderCard: FC<{ item: TData; renderCardProps?: RenderCardProps }>;
  className?: string;
  gridCols?: "1" | "2" | "3" | "4" | "5" | "6";
  emptyState?: ReactNode;
  renderCardProps?: RenderCardProps;
};

const gridColsClass = {
  "1": "grid-cols-1",
  "2": "grid-cols-1 md:grid-cols-2",
  "3": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  "5": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5",
  "6": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6",
};

export function PaginatedCardList<
  TData extends { id: string | number },
  ApiProps = Record<string, any>,
  RenderCardProps = Record<string, any>,
>(props: Readonly<PaginatedCardListProps<TData, ApiProps, RenderCardProps>>) {
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false });

  const {
    data: cardData,
    isPending,
    refetch,
    isFetching,
  } = props.apiQuery({
    page: searchParams.page ?? 1,
    limit: searchParams.limit ?? 10,
    ...(props.apiProps as ApiProps),
  });

  function handlePrevious() {
    if (cardData?.hasPreviousPage) {
      navigate({ to: ".", search: { page: (searchParams.page ?? 1) - 1 } }); // TODO: fix this
    }
  }

  function handleNext() {
    if (cardData?.hasNextPage) {
      navigate({ to: ".", search: { page: (searchParams.page ?? 1) + 1 } }); // TODO: fix this
    }
  }

  if (isPending) return <SkeletonCardList contentLength={10} />;
  if (!cardData) return <NotFoundPage />;
  return (
    <div className={cn("space-y-6", props.className)}>
      <DataListHeader
        isFetching={isPending || isFetching}
        title={props.title}
        description={props.description}
        refetch={refetch}
        addButtonLink={props.addButtonLink}
        hideRefresh={props.hideRefresh}
        addButtonProps={props.addButtonProps}
      />

      {cardData.docs?.length > 0 ? (
        <div className={cn("grid gap-4", gridColsClass[props.gridCols ?? "3"])}>
          {cardData?.docs.map((item) => (
            <props.RenderCard key={item.id} item={item} renderCardProps={props.renderCardProps} />
          ))}
        </div>
      ) : (
        <DefaultEmptyState
          title={props.title}
          emptyState={props.emptyState}
          addButtonLink={props.addButtonLink}
          addButtonProps={props.addButtonProps}
          defaultEmptyStateName={props.defaultEmptyStateName}
        />
      )}

      <BottomPagination
        onNextClick={handleNext}
        onPreviousClick={handlePrevious}
        page={searchParams.page ?? 1}
        limit={searchParams.limit ?? 10}
        count={cardData?.count ?? 0}
        hasNextPage={cardData?.hasNextPage ?? false}
        hasPreviousPage={cardData?.hasPreviousPage ?? false}
        onLimitChange={(val) => navigate({ to: ".", search: { limit: val, page: searchParams.page ?? 1 } })}
      />
    </div>
  );
}
