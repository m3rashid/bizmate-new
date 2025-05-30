import { Portal } from "solid-js/web";
import { Show, onMount, children, onCleanup, JSXElement, mergeProps, createSignal, createEffect } from "solid-js";

import { cn } from "@/utils/style";

type Alignment = "start" | "center" | "end";
type Position = "top" | "right" | "bottom" | "left";

export interface PopoverProps {
  children: JSXElement;
  triggerRef: HTMLDivElement;
  class?: string;
  offset?: number;
  position?: Position;
  alignment?: Alignment;
}

export function Popover(popoverProps: PopoverProps) {
  const props = mergeProps({ offset: 2, position: "bottom" as Position, alignment: "end" as Alignment }, popoverProps);

  const ch = children(() => props.children);
  let popoverRef: HTMLDivElement | undefined;
  let anchorRef: HTMLDivElement | undefined;

  const [open, setOpen] = createSignal(false);
  const [calculatedPosition, setCalculatedPosition] = createSignal({ top: 0, left: 0 });

  function calculatePosition() {
    if (!popoverRef || !anchorRef) return;

    const targetRect = props.triggerRef.getBoundingClientRect();
    const popoverRect = popoverRef.getBoundingClientRect();

    // Start with the default position
    let pos = props.position;
    let top = targetRect.top - popoverRect.height - props.offset;
    let left = 0;

    // If it would go above the viewport, position below
    if (top < 0) {
      top = targetRect.bottom + props.offset;
      pos = "bottom";
    }

    // Handle horizontal alignment
    if (props.alignment === "start") {
      left = targetRect.left;
    } else if (props.alignment === "center") {
      left = targetRect.left + (targetRect.width - popoverRect.width) / 2;
    } else if (props.alignment === "end") {
      left = targetRect.right - popoverRect.width;
    }

    // Make sure popover stays within viewport horizontally
    if (left < 0) left = 0;
    if (left + popoverRect.width > window.innerWidth) {
      left = window.innerWidth - popoverRect.width;
    }

    // Position the anchor point
    anchorRef.style.top = `${pos === "top" ? "100%" : "0"}`;
    anchorRef.style.transform = `translateY(${pos === "top" ? props.offset : -props.offset}px)`;

    setCalculatedPosition({ top, left });
  }

  function handleOutsideClick(e: MouseEvent) {
    if (!open() || !popoverRef) return;
    if (props.triggerRef.contains(e.target as Node) || popoverRef.contains(e.target as Node)) return;
    setOpen(false);
  }

  onMount(() => {
    const togglePopover = () => setOpen(!open());

    props.triggerRef.addEventListener("mousedown", togglePopover);
    props.triggerRef.addEventListener("touchstart", togglePopover);
    onCleanup(() => {
      props.triggerRef.removeEventListener("mousedown", togglePopover);
      props.triggerRef.removeEventListener("touchstart", togglePopover);
    });
  });

  createEffect(() => {
    if (open()) {
      setTimeout(calculatePosition, 0);
      window.addEventListener("resize", calculatePosition);
      window.addEventListener("scroll", calculatePosition);
      document.addEventListener("mousedown", handleOutsideClick);

      // Set up mutation observer to watch for content changes
      const observer = new MutationObserver(calculatePosition);
      if (popoverRef) {
        observer.observe(popoverRef, { childList: true, subtree: true, characterData: true, attributes: true });
      }

      onCleanup(() => {
        observer.disconnect();
        window.removeEventListener("resize", calculatePosition);
        window.removeEventListener("scroll", calculatePosition);
        document.removeEventListener("mousedown", handleOutsideClick);
      });
    }
  });

  return (
    <Show when={open()}>
      <Portal>
        <div class="fixed inset-0 bg-black/20" tabindex={0} />
        <div
          ref={popoverRef}
          class={cn("absolute pointer-events-auto z-50", props.class)}
          style={{ top: `${calculatedPosition().top}px`, left: `${calculatedPosition().left}px` }}
        >
          {ch()}
          <div ref={anchorRef} class="absolute w-full" />
        </div>
      </Portal>
    </Show>
  );
}
