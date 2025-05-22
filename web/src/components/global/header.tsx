import { For, JSXElement, Show } from 'solid-js';

import { auth, logout } from '@/stores/auth';
import { Popover } from '@/components/ui/popover';
import { AppLogo } from '@/components/ui/brandLogo';
import { twMerge } from 'tailwind-merge';

interface UserOption {
  label: JSXElement;
  onClick?: () => void;
}

const userOptions: Array<UserOption> = [
  { label: 'Change Workspace', onClick: () => {} },
  { label: 'Logout', onClick: logout },
];

function PopoverElement(props: Readonly<UserOption>) {
  return (
    <div
      onClick={props.onClick}
      class={twMerge(
        'py-1.5 px-3 text-sm rounded-sm',
        'onClick' in props
          ? 'cursor-pointer hover:bg-gray-100 pointer-events-auto'
          : 'pointer-events-none cursor-auto text-sm'
      )}
    >
      {props.label}
    </div>
  );
}

function Avatar() {
  let triggerRef: HTMLDivElement | undefined;

  return (
    <>
      <div
        ref={triggerRef}
        class='size-8 rounded-full cursor-pointer flex items-center justify-center'
      >
        <div class='bg-primary rounded-full size-7' />
      </div>

      <Popover
        triggerRef={triggerRef!}
        class='w-72 p-2 rounded-md bg-white border border-gray-100 shadow-sm'
      >
        <Show when={!!auth().user}>
          <PopoverElement label={`${auth().user?.name}\n${auth().user?.email}`} />
        </Show>
        <For each={userOptions}>
          {(item) => <PopoverElement label={item.label} onClick={item.onClick} />}
        </For>
      </Popover>
    </>
  );
}

export function Header() {
  return (
    <header class='bg-white h-12 border-b border-b-gray-100 shadow-sm w-screen px-2 sm:px-4 flex items-center justify-between'>
      <AppLogo />
      <Avatar />
    </header>
  );
}
