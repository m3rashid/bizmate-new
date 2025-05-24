import User from 'lucide-solid/icons/user';
import { For, JSXElement, Show } from 'solid-js';

import { cn } from '@/utils/style';
import { auth, logout } from '@/stores/auth';
import { Popover } from '@/components/ui/popover';
import { AppLogo } from '@/components/ui/brandLogo';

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
      class={cn(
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
        class='size-8 rounded-full cursor-pointer flex items-center justify-center bg-primary p-1.5 border border-gray-800'
      >
        <User class='size-6 text-gray-800' />
      </div>

      <Popover
        triggerRef={triggerRef!}
        class='w-64 py-2 rounded-md bg-white border border-gray-100 shadow-sm'
      >
        <Show when={!!auth().user}>
          <PopoverElement
            label={
              <>
                {auth().user?.name}
                <br />
                {auth().user?.email}
              </>
            }
          />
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
