import { Portal } from 'solid-js/web';
import { useNavigate } from '@tanstack/solid-router';
import { createSignal, For, JSX, onCleanup, onMount, Show } from 'solid-js';
import { logout } from '@/stores/auth';
import { twMerge } from 'tailwind-merge';

type UserOption = {
  label: JSX.Element;
  onClick: () => void;
};

const userOptions: Array<UserOption> = [
  { label: 'Change Workspace', onClick: () => {} },
  { label: 'Logout', onClick: logout },
];

function Avatar() {
  let avatarRef;
  let portalRef;
  const [open, setOpen] = createSignal(false);

  onMount(() => {
    function clickListener(e: MouseEvent) {
      if (!open()) return;
      if ((avatarRef as any).contains(e.target) || (portalRef as any).contains(e.target)) return;
      setOpen(false);
    }

    window.addEventListener('click', clickListener);
    onCleanup(() => {
      window.removeEventListener('click', clickListener);
    });
  });

  return (
    <>
      <div
        ref={avatarRef}
        class='size-8 rounded-full cursor-pointer flex items-center justify-center'
        onClick={() => setOpen(true)}
      >
        <div class='bg-primary rounded-full size-7'></div>
      </div>

      <Show when={open()}>
        <Portal>
          <div
            ref={portalRef}
            class='absolute top-10 right-2 w-72 p-2 rounded-md bg-white border border-gray-100 shadow-sm'
          >
            <For each={userOptions}>
              {(item) => (
                <div onClick={item.onClick} class='px-3 py-1.5 text-sm rounded-sm cursor-pointer hover:bg-gray-100'>
                  {item.label}
                </div>
              )}
            </For>
          </div>
        </Portal>
      </Show>
    </>
  );
}

export function AppLogo() {
  const navigate = useNavigate();

  return (
    <div class='flex items-center gap-2' onClick={() => navigate({ to: '/' })}>
      <img src='/logo.png' class='h-6' />
      <div class='hidden sm:block text-lg font-semibold'>Bizmate</div>
    </div>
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
