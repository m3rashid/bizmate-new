import XMark from 'lucide-solid/icons/x';
import { Show, Portal } from 'solid-js/web';
import { JSXElement, children, createEffect, onCleanup } from 'solid-js';

export type ModalProps = {
  children: JSXElement;
  open: boolean;
  title?: JSXElement | string;
  setOpen: (val: boolean) => void;
  class?: string;
  titleClass?: string;
};

function cn(...classes: (string | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function Modal(props: Readonly<ModalProps>) {
  let modalPanelOuter: HTMLDivElement;
  const ch = children(() => props.children);

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') props.setOpen(false);
  }

  function handleModalPanelOuterClick(e: MouseEvent) {
    if (e.target === modalPanelOuter!) props.setOpen(false);
  }

  createEffect(() => {
    if (props.open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    }
  });

  onCleanup(() => {
    document.removeEventListener('keydown', handleKeyDown);
    document.body.style.overflow = '';
  });

  return (
    <Show when={props.open}>
      <Portal>
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby={props.title ? 'modal-title' : undefined}
          class='absolute h-screen w-screen top-0 left-0 flex items-center justify-center overflow-auto'
        >
          <div
            ref={modalPanelOuter!}
            onClick={handleModalPanelOuterClick}
            class={cn(
              'absolute top-0 left-0 w-screen h-screen bg-black/75 transition-opacity duration-300',
              props.open ? 'opacity-50' : 'opacity-0'
            )}
          />

          <div
            tabindex='-1'
            class={cn(
              'w-full rounded-lg bg-white text-left shadow-md transition-all duration-300 sm:max-w-xl md:max-w-3xl',
              props.open ? 'opacity-100 scale-100' : 'opacity-0 scale-50',
              props.class
            )}
          >
            <Show when={props.title}>
              <div class='flex w-full items-center justify-between gap-4 border-b border-disabledlight p-3'>
                <h3
                  id='modal-title'
                  class={cn('text-base font-semibold leading-6 text-gray-900', props.titleClass)}
                >
                  {props.title}
                </h3>

                <XMark
                  class='cursor-pointer hover:text-gray-600'
                  onClick={() => props.setOpen(false)}
                />
              </div>
            </Show>

            {ch()}
          </div>
        </div>
      </Portal>
    </Show>
  );
}
