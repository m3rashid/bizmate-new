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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type BottomPaginationProps = PaginationType & {
  onNextClick: () => void;
  onPreviousClick: () => void;
  onLimitChange: (limit: number) => void;
};

const LIMIT_OPTIONS = [10, 15, 20, 50, 75, 100];

export function BottomPagination(props: Readonly<BottomPaginationProps>) {
  if (!props.limit || !props.count) return null;
  return (
    <div className="flex justify-end">
      <div className="flex items-center justify-end gap-4 w-min">
        <Pagination className="w-min">
          <PaginationContent className="gap-4">
            <PaginationItem>
              <PaginationPrevious
                size="sm"
                onClick={props.onPreviousClick}
                className={cn(
                  "select-none",
                  props.hasPreviousPage ? "cursor-pointer opacity-50" : "cursor-not-allowed",
                )}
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

        <Select value={props.limit.toString()} onValueChange={(value) => props.onLimitChange(Number(value))}>
          <SelectTrigger>
            <SelectValue>{props.limit} items per page</SelectValue>
          </SelectTrigger>

          <SelectContent>
            {LIMIT_OPTIONS.map((limit) => (
              <SelectItem key={limit} value={limit.toString()}>
                {limit}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
