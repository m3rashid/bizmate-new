import { For } from 'solid-js';
import { twMerge } from 'tailwind-merge';

export type LoaderProps = {
  class?: string;
};

export function PingLoader(props: LoaderProps) {
  return (
    <div
      class={twMerge(
        'flex h-4 w-4 animate-ping items-center justify-center rounded-full border-4 border-primaryLight bg-primary',
        props.class
      )}
    />
  );
}

export function LogoLoader(props: LoaderProps) {
  return (
    <img
      height={80}
      width={80}
      alt='Loading icon'
      src='/logos/bizmate.png'
      class={twMerge('h-20 w-20 animate-bounce', props.class)}
    />
  );
}

export function PageLoader(props: LoaderProps) {
  return (
    <div class='flex h-full min-h-[800px] items-center justify-center'>
      <LogoLoader {...props} />
    </div>
  );
}

export function SkeletonTable(props: { contentLength?: number }) {
  return (
    <div class='animate-pulse'>
      <div class='mb-4 flex justify-between'>
        <For each={Array(2).fill(1)}>
          {() => <div class='h-12 w-1/4 rounded bg-skeletonDark' />}
        </For>
      </div>

      <div class='mb-1 bg-skeletonDark p-6'></div>
      <For each={Array(props.contentLength ?? 10)}>
        {() => <div class='mb-1 bg-skeletonLight py-5' />}
      </For>
    </div>
  );
}

export function SkeletonCardList(props: { contentLength?: number }) {
  return (
    <div class='animate-pulse'>
      <div class='mb-4 flex justify-between'>
        <For each={Array(2).fill(1)}>
          {() => <div class='h-12 w-1/4 rounded bg-skeletonDark' />}
        </For>
      </div>

      <div class='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        <For each={Array(props.contentLength ?? 10)}>
          {() => <div class='mb-1 h-16 rounded-lg bg-skeletonLight py-5 sm:h-24 md:h-28' />}
        </For>
      </div>
    </div>
  );
}
