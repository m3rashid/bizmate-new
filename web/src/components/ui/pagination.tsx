import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { type PaginationType } from "@/utils/types";

type PaginationProps = PaginationType & {
  onPreviousClick: () => void;
  onNextClick: () => void;
};

export function Pagination(props: PaginationProps) {
  if (!props.limit || !props.count) return null;

  return (
    <nav
      class="flex flex-1 items-center justify-end gap-4 border-b-2 border-pageBg bg-white p-2"
      aria-label="Pagination"
    >
      <Button size="small" variant="simple" disabled={!props.hasPreviousPage} onClick={props.onPreviousClick}>
        Previous
      </Button>

      <Chip variant="simple" class="h-full">
        {props.page}
      </Chip>

      <Button size="small" variant="simple" disabled={!props.hasNextPage} onClick={props.onNextClick}>
        'Next'
      </Button>
    </nav>
  );
}
