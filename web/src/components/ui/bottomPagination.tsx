import {
  Pagination,
  PaginationItem,
  PaginationNext,
  PaginationContent,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { PaginationType } from "@/lib/types";

type BottomPaginationProps = PaginationType & {
  onNextClick: () => void;
  onPreviousClick: () => void;
};

export function BottomPagination(props: Readonly<BottomPaginationProps>) {
  if (!props.limit || !props.count) return null;
  return (
    <Pagination>
      <PaginationContent className="gap-4">
        <PaginationItem>
          <PaginationPrevious
            size="sm"
            onClick={props.onPreviousClick}
            className={cn("select-none", props.hasPreviousPage ? "cursor-pointer opacity-50" : "cursor-not-allowed")}
          />
        </PaginationItem>

        <PaginationItem>
          <Badge variant="outline" className="select-none">
            {props.page}
          </Badge>
        </PaginationItem>

        <PaginationItem>
          <PaginationNext
            size="sm"
            onClick={props.onNextClick}
            className={cn("select-none", props.hasNextPage ? "cursor-pointer opacity-50" : "cursor-not-allowed")}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
