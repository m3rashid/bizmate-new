import { type ReactNode, useMemo, useCallback, memo } from "react";

import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationContent,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";
import type { PaginationType } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";

interface CardListProps<TData extends { id: string | number }> {
  data: TData[];
  renderCard: (item: TData, index: number) => ReactNode;
  pagination?: PaginationType;
  onPageChange?: (page: number) => void;
  className?: string;
  cardClassName?: string;
  emptyMessage?: string;
  gridCols?: "1" | "2" | "3" | "4" | "5" | "6";
}

const gridColsClass = {
  "1": "grid-cols-1",
  "2": "grid-cols-1 md:grid-cols-2",
  "3": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  "5": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5",
  "6": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6",
};

function CardListComponent<TData extends { id: string | number }>({
  data,
  renderCard,
  pagination,
  onPageChange,
  className,
  cardClassName,
  emptyMessage = "No items found.",
  gridCols = "3",
}: Readonly<CardListProps<TData>>) {
  // Generate pagination range - memoized for performance
  const paginationRange = useMemo(() => {
    if (!pagination) return [];

    const { page, count, limit } = pagination;
    const totalPages = Math.ceil(count / limit);
    const range: (number | "ellipsis")[] = [];

    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        range.push(i);
      }
    } else {
      // Always show first page
      range.push(1);

      if (page > 3) {
        range.push("ellipsis");
      }

      // Show pages around current page
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        range.push(i);
      }

      if (page < totalPages - 2) {
        range.push("ellipsis");
      }

      // Always show last page
      if (totalPages > 1) {
        range.push(totalPages);
      }
    }

    return range;
  }, [pagination]);

  // Memoize pagination handlers for performance
  const handlePrevious = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (pagination?.hasPreviousPage && onPageChange) onPageChange(pagination.page - 1);
    },
    [pagination?.hasPreviousPage, pagination?.page, onPageChange],
  );

  const handleNext = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (pagination?.hasNextPage && onPageChange) onPageChange(pagination.page + 1);
    },
    [pagination?.hasNextPage, pagination?.page, onPageChange],
  );

  const handlePageClick = useCallback(
    (pageNum: number) => (e: React.MouseEvent) => {
      e.preventDefault();
      if (onPageChange && pageNum !== pagination?.page) onPageChange(pageNum);
    },
    [onPageChange, pagination?.page],
  );

  // Memoize pagination info calculation
  const paginationInfo = useMemo(() => {
    if (!pagination) return null;

    const showing = Math.min((pagination.page - 1) * pagination.limit + 1, pagination.count);
    const to = Math.min(pagination.page * pagination.limit, pagination.count);
    const totalPages = Math.ceil(pagination.count / pagination.limit);

    return { showing, to, totalPages };
  }, [pagination]);

  return (
    <div className={cn("space-y-6", className)}>
      {/* Cards Grid */}
      {data.length > 0 ? (
        <div className={cn("grid gap-4", gridColsClass[gridCols])}>
          {data.map((item, index) => (
            <Card key={item.id} className={cn("h-fit", cardClassName)}>
              <CardContent className="p-0">{renderCard(item, index)}</CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex items-center justify-center py-16">
            <p className="text-muted-foreground text-center">{emptyMessage}</p>
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {pagination && pagination.count > pagination.limit && (
        <Pagination>
          <PaginationContent>
            {/* Previous Button */}
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={handlePrevious}
                className={cn(!pagination.hasPreviousPage && "pointer-events-none opacity-50")}
              />
            </PaginationItem>

            {/* Page Numbers */}
            {paginationRange.map((pageNum, index) => (
              <PaginationItem key={`${pageNum}-${index}`}>
                {pageNum === "ellipsis" ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink href="#" onClick={handlePageClick(pageNum)} isActive={pageNum === pagination.page}>
                    {pageNum}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}

            {/* Next Button */}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={handleNext}
                className={cn(!pagination.hasNextPage && "pointer-events-none opacity-50")}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* Pagination Info */}
      {paginationInfo && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>
            Showing {paginationInfo.showing} to {paginationInfo.to} of {pagination!.count} results
          </p>
          <p>
            Page {pagination!.page} of {paginationInfo.totalPages}
          </p>
        </div>
      )}
    </div>
  );
}

// Export memoized component for performance
export const CardList = memo(CardListComponent) as typeof CardListComponent;
