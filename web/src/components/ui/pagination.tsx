import { Chip } from '@/components/ui/chip';
import { Button } from '@/components/ui/button';
import { type PaginationType } from '@/utils/types';

type PaginationProps = PaginationType & {
  onPreviousClick: () => void;
  onNextClick: () => void;
};

export function Pagination(props: PaginationProps) {
  if (!props.limit || !props.count) return null;

  return (
    <nav
      class='flex items-center justify-between border-b-2 border-pageBg bg-white p-2'
      aria-label='Pagination'
    >
      <div class='hidden sm:block'>
        <p class='text-sm text-gray-700'>
          {'Showing '}&nbsp;
          <span class='font-semibold'>{(props.page - 1) * props.limit + 1}</span>
          &nbsp;-&nbsp;
          <span class='font-semibold'>{Math.min(props.page * props.limit, props.totalDocs)}</span>
          &nbsp;of &nbsp;
          <span class='font-semibold'>{props.totalDocs}</span>&nbsp;result
        </p>
      </div>
      <div class='flex flex-1 justify-between gap-4 sm:justify-end'>
        <Button
          size='small'
          variant='simple'
          disabled={!props.hasPreviousPage}
          onClick={props.onPreviousClick}
        >
          Previous
        </Button>

        <Chip variant='simple' class='h-full'>
          {props.page}
        </Chip>

        <Button
          size='small'
          variant='simple'
          disabled={!props.hasNextPage}
          onClick={props.onNextClick}
        >
          'Next'
        </Button>
      </div>
    </nav>
  );
}
