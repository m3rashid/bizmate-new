import {
  Show,
  onMount,
  children,
  onCleanup,
  JSXElement,
  mergeProps,
  createSignal,
  createEffect,
} from 'solid-js';
import { Portal } from 'solid-js/web';

import { cn } from '@/utils/style';
import { Transition } from 'solid-transition-group';

type Alignment = 'start' | 'center' | 'end';
type Position = 'top' | 'right' | 'bottom' | 'left';

export interface PopoverProps {
  children: JSXElement;
  triggerRef: HTMLDivElement;
  class?: string;
  offset?: number;
  position?: Position;
  alignment?: Alignment;
}

export function Popover(popoverProps: PopoverProps) {
  const props = mergeProps(
    { offset: 2, position: 'bottom' as Position, alignment: 'end' as Alignment },
    popoverProps
  );

  const c = children(() => props.children);
  let popoverRef: HTMLDivElement | undefined;

  const [open, setOpen] = createSignal(false);
  const [calculatedPosition, setCalculatedPosition] = createSignal({ top: 0, left: 0 });

  function calculatePosition() {
    if (!popoverRef) return;

    const targetRect = props.triggerRef.getBoundingClientRect();
    const popoverRect = popoverRef.getBoundingClientRect();

    // Start with the default position
    let pos = props.position;
    let top = 0;
    let left = 0;

    if (pos === 'top') {
      top = targetRect.top - popoverRect.height - props.offset;
      // If it would go above the viewport, try bottom
      if (top < 0) pos = 'bottom';
    }

    if (pos === 'bottom') {
      top = targetRect.bottom + props.offset;
      // If it would go below the viewport, try top
      if (top + popoverRect.height > window.innerHeight) {
        pos = 'top';
        top = targetRect.top - popoverRect.height - props.offset;
      }
    }

    if (pos === 'left') {
      left = targetRect.left - popoverRect.width - props.offset;
      // If it would go outside the left viewport, try right
      if (left < 0) pos = 'right';
    }

    if (pos === 'right') {
      left = targetRect.right + props.offset;
      // If it would go outside the right viewport, try left
      if (left + popoverRect.width > window.innerWidth) {
        pos = 'left';
        left = targetRect.left - popoverRect.width - props.offset;
      }
    }

    if (pos === 'top' || pos === 'bottom') {
      // Horizontal alignment
      if (props.alignment === 'start') {
        left = targetRect.left;
      } else if (props.alignment === 'center') {
        left = targetRect.left + (targetRect.width - popoverRect.width) / 2;
      } else if (props.alignment === 'end') {
        left = targetRect.right - popoverRect.width;
      }
    } else {
      // Vertical alignment for left/right
      if (props.alignment === 'start') {
        top = targetRect.top;
      } else if (props.alignment === 'center') {
        top = targetRect.top + (targetRect.height - popoverRect.height) / 2;
      } else if (props.alignment === 'end') {
        top = targetRect.bottom - popoverRect.height;
      }
    }

    // Make sure popover stays within viewport
    if (left < 0) left = 0;
    if (left + popoverRect.width > window.innerWidth) {
      left = window.innerWidth - popoverRect.width;
    }
    if (top < 0) top = 0;
    if (top + popoverRect.height > window.innerHeight) {
      top = window.innerHeight - popoverRect.height;
    }

    // setPosition(pos);
    setCalculatedPosition({ top, left });
  }

  function handleOutsideClick(e: MouseEvent) {
    if (!open() || !popoverRef) return;
    if (props.triggerRef.contains(e.target as any) || popoverRef.contains(e.target as any)) return;
    setOpen(false);
  }

  onMount(() => {
    const togglePopover = () => setOpen(!open());

    props.triggerRef.addEventListener('mousedown', togglePopover);
    props.triggerRef.addEventListener('touchstart', togglePopover);
    onCleanup(() => {
      props.triggerRef.removeEventListener('mousedown', togglePopover);
      props.triggerRef.removeEventListener('touchstart', togglePopover);
    });
  });

  createEffect(() => {
    if (open()) {
      setTimeout(calculatePosition, 0);
      window.addEventListener('resize', calculatePosition);
      window.addEventListener('scroll', calculatePosition);
      document.addEventListener('mousedown', handleOutsideClick);
    }

    onCleanup(() => {
      window.removeEventListener('resize', calculatePosition);
      window.removeEventListener('scroll', calculatePosition);
      document.removeEventListener('mousedown', handleOutsideClick);
    });
  });

  return (
    <Transition>
      <Show when={open()}>
        <Portal>
          <div
            ref={popoverRef}
            onClick={(e) => e.stopPropagation()}
            class={cn('pointer-events-none', props.class)}
            style={{
              position: 'absolute',
              top: `${calculatedPosition().top}px`,
              left: `${calculatedPosition().left}px`,
            }}
          >
            {c()}
          </div>
        </Portal>
      </Show>
    </Transition>
  );
}
