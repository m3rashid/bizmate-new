import { createSignal, JSXElement, onMount, onCleanup, Show } from "solid-js";

import { cn } from "@/utils/style";

interface ResizablePanesProps {
  leftPane: JSXElement;
  centerPane: JSXElement;
  rightPane?: JSXElement;
  localStoreKey: string;

  leftMinWidth?: number;
  leftDefaultWidth: number;
  leftMaxWidth?: number;

  rightMinWidth?: number;
  rightDefaultWidth: number;
  rightMaxWidth?: number;
}

const resizerWidth = 5;

function getPaneDefaultWidth(key: string) {
  try {
    const val = localStorage.getItem(key);
    if (!val) throw new Error("No value found");

    const res = JSON.parse(val);
    if (!res.left || !res.right) throw new Error("Invalid value");
    return { left: res.left, right: res.right };
  } catch (err) {
    return undefined;
  }
}

export function ResizableVerticalPanes(props: ResizablePanesProps) {
  const defaultWidths = getPaneDefaultWidth(props.localStoreKey);

  const [leftWidth, setLeftWidth] = createSignal(defaultWidths?.left || props.leftDefaultWidth);
  const [rightWidth, setRightWidth] = createSignal(defaultWidths?.right || props.rightDefaultWidth);
  const [isResizingLeft, setIsResizingLeft] = createSignal(false);
  const [isResizingRight, setIsResizingRight] = createSignal(false);

  let containerRef: HTMLDivElement | undefined;

  const handleMouseDown = (side: "left" | "right") => (e: MouseEvent) => {
    e.preventDefault();
    if (side === "left") setIsResizingLeft(true);
    else setIsResizingRight(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!containerRef) return;

    const containerRect = containerRef.getBoundingClientRect();
    const containerWidth = containerRect.width;

    if (isResizingLeft()) {
      const newLeftWidth = e.clientX - containerRect.left;
      const minWidth = props.leftMinWidth || 200;
      const maxWidth =
        props.leftMaxWidth || containerWidth - (props.rightMinWidth || 200) - rightWidth() - resizerWidth;

      const leftWidth = Math.max(minWidth, Math.min(maxWidth, newLeftWidth));
      localStorage.setItem(props.localStoreKey, JSON.stringify({ left: leftWidth, right: rightWidth() }));
      setLeftWidth(leftWidth);
    }

    if (isResizingRight()) {
      const newRightWidth = containerRect.right - e.clientX;
      const minWidth = props.rightMinWidth || 200;
      const maxWidth = props.rightMaxWidth || containerWidth - leftWidth() - (props.leftMinWidth || 200) - resizerWidth;

      const rightWidth = Math.max(minWidth, Math.min(maxWidth, newRightWidth));
      localStorage.setItem(props.localStoreKey, JSON.stringify({ left: leftWidth(), right: rightWidth }));
      setRightWidth(rightWidth);
    }
  };

  const handleMouseUp = () => {
    setIsResizingLeft(false);
    setIsResizingRight(false);
  };

  onMount(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  });

  onCleanup(() => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  });

  return (
    <div ref={containerRef} class="flex h-full w-full overflow-hidden">
      {/* Left Pane */}
      <div
        class="flex-shrink-0 bg-gray-50 border-r border-gray-200 overflow-hidden"
        style={{ width: `${leftWidth()}px` }}
      >
        {props.leftPane}
      </div>

      {/* Left Resizer */}
      <div
        onMouseDown={handleMouseDown("left")}
        style={{ width: `${resizerWidth}px` }}
        class={cn(
          "bg-gray-200 hover:bg-primarylight cursor-col-resize flex-shrink-0 transition-colors",
          isResizingLeft() ? "bg-primarylight" : ""
        )}
      />

      {/* Center Pane */}
      <div class="flex-1 min-w-0 overflow-hidden">{props.centerPane}</div>

      <div
        onMouseDown={handleMouseDown("right")}
        style={{ width: `${resizerWidth}px` }}
        class={cn(
          "bg-gray-200 hover:bg-primarylight cursor-col-resize flex-shrink-0 transition-colors",
          isResizingRight() ? "bg-primarylight" : ""
        )}
      />

      <Show when={props.rightPane}>
        <div
          class="flex-shrink-0 bg-gray-50 border-l border-gray-200 overflow-hidden"
          style={{ width: `${rightWidth()}px` }}
        >
          {props.rightPane}
        </div>
      </Show>
    </div>
  );
}
