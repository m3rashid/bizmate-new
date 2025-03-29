import { For, JSXElement } from 'solid-js';

import { logout } from '@/stores/auth';
import { Popover } from '@/components/ui/popover';
import { AppLogo } from '@/components/ui/brandLogo';

interface UserOption {
  label: JSXElement;
  onClick: () => void;
};

const userOptions: Array<UserOption> = [
  { label: 'Change Workspace', onClick: () => {} },
  { label: 'Logout', onClick: logout },
];

function Avatar() {
  let triggerRef: HTMLDivElement | undefined;

  return (
    <>
      <div ref={triggerRef} class='size-8 rounded-full cursor-pointer flex items-center justify-center'>
        <div class='bg-primary rounded-full size-7' />
      </div>

      <Popover triggerRef={triggerRef!} class='w-72 p-2 rounded-md bg-white border border-gray-100 shadow-sm'>
        <For each={userOptions}>
          {(item) => (
            <div
              onClick={item.onClick}
              class='px-3 py-1.5 text-sm rounded-sm cursor-pointer hover:bg-gray-100 pointer-events-auto'
            >
              {item.label}
            </div>
          )}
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
