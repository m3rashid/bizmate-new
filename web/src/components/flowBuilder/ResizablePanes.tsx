import { createSignal, JSXElement, onMount, onCleanup } from 'solid-js';
import { cn } from '@/utils/style';

interface ResizablePanesProps {
  leftPane: JSXElement;
  centerPane: JSXElement;
  rightPane: JSXElement;
  leftMinWidth?: number;
  rightMinWidth?: number;
  leftDefaultWidth?: number;
  rightDefaultWidth?: number;
}

export function ResizablePanes(props: ResizablePanesProps) {
  const [leftWidth, setLeftWidth] = createSignal(props.leftDefaultWidth || 300);
  const [rightWidth, setRightWidth] = createSignal(
    props.rightDefaultWidth || 300
  );
  const [isResizingLeft, setIsResizingLeft] = createSignal(false);
  const [isResizingRight, setIsResizingRight] = createSignal(false);

  let containerRef: HTMLDivElement | undefined;

  const handleMouseDown = (side: 'left' | 'right') => (e: MouseEvent) => {
    e.preventDefault();
    if (side === 'left') {
      setIsResizingLeft(true);
    } else {
      setIsResizingRight(true);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!containerRef) return;

    const containerRect = containerRef.getBoundingClientRect();
    const containerWidth = containerRect.width;

    if (isResizingLeft()) {
      const newLeftWidth = e.clientX - containerRect.left;
      const minWidth = props.leftMinWidth || 200;
      const maxWidth =
        containerWidth - (props.rightMinWidth || 200) - rightWidth() - 20; // 20px for resizers

      setLeftWidth(Math.max(minWidth, Math.min(maxWidth, newLeftWidth)));
    }

    if (isResizingRight()) {
      const newRightWidth = containerRect.right - e.clientX;
      const minWidth = props.rightMinWidth || 200;
      const maxWidth =
        containerWidth - leftWidth() - (props.leftMinWidth || 200) - 20; // 20px for resizers

      setRightWidth(Math.max(minWidth, Math.min(maxWidth, newRightWidth)));
    }
  };

  const handleMouseUp = () => {
    setIsResizingLeft(false);
    setIsResizingRight(false);
  };

  onMount(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  });

  onCleanup(() => {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  });

  return (
    <div ref={containerRef} class='flex h-full w-full overflow-hidden'>
      {/* Left Pane */}
      <div
        class='flex-shrink-0 bg-gray-50 border-r border-gray-200 overflow-hidden'
        style={{ width: `${leftWidth()}px` }}
      >
        {props.leftPane}
      </div>

      {/* Left Resizer */}
      <div
        class={cn(
          'w-2 bg-gray-200 hover:bg-gray-300 cursor-col-resize flex-shrink-0 transition-colors',
          isResizingLeft() ? 'bg-blue-400' : ''
        )}
        onMouseDown={handleMouseDown('left')}
      />

      {/* Center Pane */}
      <div class='flex-1 min-w-0 overflow-hidden'>{props.centerPane}</div>

      {/* Right Resizer */}
      <div
        class={cn(
          'w-2 bg-gray-200 hover:bg-gray-300 cursor-col-resize flex-shrink-0 transition-colors',
          isResizingRight() ? 'bg-blue-400' : ''
        )}
        onMouseDown={handleMouseDown('right')}
      />

      {/* Right Pane */}
      <div
        class='flex-shrink-0 bg-gray-50 border-l border-gray-200 overflow-hidden'
        style={{ width: `${rightWidth()}px` }}
      >
        {props.rightPane}
      </div>
    </div>
  );
}
