import { For, onMount, onCleanup, createSignal } from 'solid-js';
import { createDroppable, useDragDropContext } from '@thisbeyond/solid-dnd';
import { flowBuilderStore, nodeTemplates } from '@/stores/flowBuilder';
import {
  FlowNode as FlowNodeComponent,
  getDragOffset,
  clearDragOffset,
} from './FlowNode';
import { EdgeRenderer } from './EdgeRenderer';
import { NodeType, Position } from '@/types/flowBuilder';
import { cn } from '@/utils/style';

// Connection Line Component
function ConnectionLine(props: {
  startNode: { nodeId: string; handle?: string };
  mousePosition: Position;
  canvasOffset: Position;
}) {
  const startNode = flowBuilderStore.nodes.find(
    (n) => n.id === props.startNode.nodeId
  );
  if (!startNode) return null;

  // Calculate start position based on handle
  let startX = startNode.position.x;
  let startY = startNode.position.y;

  if (props.startNode.handle === 'true') {
    startX = startNode.position.x - startNode.size.width / 4;
    startY = startNode.position.y + startNode.size.height / 2;
  } else if (props.startNode.handle === 'false') {
    startX = startNode.position.x + startNode.size.width / 4;
    startY = startNode.position.y + startNode.size.height / 2;
  } else if (startNode.type !== 'start') {
    // Input handle (top)
    startY = startNode.position.y - startNode.size.height / 2;
  } else {
    // Output handle (bottom)
    startY = startNode.position.y + startNode.size.height / 2;
  }

  // Adjust for canvas offset
  const adjustedStartX = startX + props.canvasOffset.x;
  const adjustedStartY = startY + props.canvasOffset.y;

  const strokeColor =
    props.startNode.handle === 'true'
      ? '#10b981'
      : props.startNode.handle === 'false'
      ? '#ef4444'
      : '#6b7280';

  return (
    <svg
      class='absolute inset-0 pointer-events-none'
      style={{ 'z-index': 1000 }}
    >
      <line
        x1={adjustedStartX}
        y1={adjustedStartY}
        x2={props.mousePosition.x}
        y2={props.mousePosition.y}
        stroke={strokeColor}
        stroke-width='2'
        stroke-dasharray='5,5'
        opacity='0.7'
      />
      <circle
        cx={props.mousePosition.x}
        cy={props.mousePosition.y}
        r='4'
        fill={strokeColor}
        opacity='0.7'
      />
    </svg>
  );
}

export function FlowCanvas() {
  const [canvasOffset, setCanvasOffset] = createSignal({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = createSignal(false);
  const [dragStart, setDragStart] = createSignal({ x: 0, y: 0 });
  const [hasDragged, setHasDragged] = createSignal(false);
  const [lastMousePosition, setLastMousePosition] = createSignal({
    x: 0,
    y: 0,
  });
  const [connectionMousePos, setConnectionMousePos] = createSignal({
    x: 0,
    y: 0,
  });

  let canvasRef: HTMLDivElement | undefined;
  const droppable = createDroppable('canvas');
  const [, { onDragEnd }] = useDragDropContext()!;

  // Track mouse position for drop calculations and connections
  const handleMouseMove = (e: MouseEvent) => {
    setLastMousePosition({ x: e.clientX, y: e.clientY });

    // Update connection line position if connecting
    if (flowBuilderStore.isConnecting && canvasRef) {
      const rect = canvasRef.getBoundingClientRect();
      setConnectionMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }

    if (isDragging()) {
      const deltaX = e.clientX - dragStart().x;
      const deltaY = e.clientY - dragStart().y;

      // Mark that we've actually dragged if movement is significant
      if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
        setHasDragged(true);
      }

      const currentOffset = canvasOffset();

      setCanvasOffset({
        x: currentOffset.x + deltaX,
        y: currentOffset.y + deltaY,
      });

      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  // Handle canvas panning and selection
  const handleMouseDown = (e: MouseEvent) => {
    if (e.target === canvasRef) {
      setIsDragging(true);
      setHasDragged(false);
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = (e: MouseEvent) => {
    if (isDragging()) {
      setIsDragging(false);

      // If we didn't actually drag and clicked on the canvas, clear the selection
      if (!hasDragged() && e.target === canvasRef) {
        flowBuilderStore.clearSelection();
      }

      setHasDragged(false);
    }
  };

  // Handle zoom
  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    // TODO: Implement zoom functionality
  };

  // Handle canvas click to add nodes and clear selection
  const handleCanvasClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;

    // Check if click is on canvas or background elements (not on nodes or UI elements)
    const isEmptyCanvasClick =
      target === canvasRef ||
      target.classList.contains('canvas-background') ||
      target.classList.contains('canvas-grid') ||
      target.classList.contains('canvas-content') ||
      target.classList.contains('canvas-instructions');

    if (isEmptyCanvasClick) {
      // Cancel any active connection
      if (flowBuilderStore.isConnecting) {
        flowBuilderStore.cancelConnection();
        return;
      }

      // Single click on empty canvas - clear selection
      flowBuilderStore.clearSelection();
    }
  };

  onMount(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  });

  onCleanup(() => {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  });

  // Handle drop events - support both new nodes and existing node repositioning
  onDragEnd((event: any) => {
    const { draggable, droppable: drop } = event;

    // Only handle drops on this canvas
    if (!canvasRef || !draggable?.id || !drop || drop.id !== 'canvas') {
      return;
    }

    const dragId = draggable.id as string;
    const rect = canvasRef.getBoundingClientRect();
    const offset = canvasOffset();
    const mousePos = lastMousePosition();

    if (dragId.startsWith('node-')) {
      // Moving an existing node - account for drag offset and center positioning
      const nodeId = dragId.replace('node-', '');
      const dragOffset = getDragOffset(dragId);
      const node = flowBuilderStore.nodes.find((n) => n.id === nodeId);

      if (node) {
        // Calculate position accounting for:
        // 1. Where the user clicked on the node (dragOffset)
        // 2. Center-based positioning (node uses center coordinates)
        const position: Position = {
          x:
            mousePos.x -
            rect.left -
            offset.x -
            dragOffset.x +
            node.size.width / 2,
          y:
            mousePos.y -
            rect.top -
            offset.y -
            dragOffset.y +
            node.size.height / 2,
        };

        flowBuilderStore.moveNode(nodeId, position);
      }

      // Clean up the drag offset
      clearDragOffset(dragId);
    } else {
      // Adding a new node from palette - position at cursor (center-based)
      const nodeType = dragId as NodeType;
      const template = nodeTemplates.find((t) => t.type === nodeType);

      if (template) {
        // Since FlowNode uses center-based positioning, we provide the center coordinates
        const position: Position = {
          x: mousePos.x - rect.left - offset.x,
          y: mousePos.y - rect.top - offset.y,
        };

        flowBuilderStore.addNode(nodeType, position);
      }
    }
  });

  return (
    <div class='h-full w-full relative overflow-hidden bg-gray-100'>
      <div
        ref={(el) => {
          canvasRef = el;
          droppable(el);
        }}
        class={cn(
          'h-full w-full relative canvas-background border-2 border-dashed',
          isDragging() ? 'cursor-grabbing' : 'cursor-grab',
          droppable.isActiveDroppable
            ? 'bg-blue-50 border-blue-300'
            : 'border-gray-300'
        )}
        onMouseDown={handleMouseDown}
        onWheel={handleWheel}
        onClick={handleCanvasClick}
      >
        {/* Grid Background */}
        <div
          class='absolute inset-0 opacity-20 canvas-grid'
          style={{
            'background-image': `
              linear-gradient(to right, #e5e7eb 1px, transparent 1px),
              linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
            `,
            'background-size': '20px 20px',
            transform: `translate(${canvasOffset().x % 20}px, ${
              canvasOffset().y % 20
            }px)`,
          }}
        />

        {/* Canvas Content */}
        <div
          class='absolute inset-0 canvas-content'
          style={{
            transform: `translate(${canvasOffset().x}px, ${
              canvasOffset().y
            }px)`,
          }}
        >
          {/* Edges */}
          <EdgeRenderer
            edges={flowBuilderStore.edges}
            nodes={flowBuilderStore.nodes}
            offset={canvasOffset()}
          />

          {/* Nodes */}
          <For each={flowBuilderStore.nodes}>
            {(node) => (
              <FlowNodeComponent
                node={node}
                isSelected={flowBuilderStore.state.selectedNodeId === node.id}
                onSelect={() => flowBuilderStore.selectNode(node.id)}
                onMove={(position: Position) =>
                  flowBuilderStore.moveNode(node.id, position)
                }
                onDelete={() => flowBuilderStore.deleteNode(node.id)}
              />
            )}
          </For>
        </div>

        {/* Connection Line */}
        {flowBuilderStore.isConnecting && flowBuilderStore.connectionStart && (
          <ConnectionLine
            startNode={flowBuilderStore.connectionStart}
            mousePosition={connectionMousePos()}
            canvasOffset={canvasOffset()}
          />
        )}

        {/* Canvas Info */}
        <div class='absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm text-gray-600 shadow-sm pointer-events-auto'>
          <div>Nodes: {flowBuilderStore.nodes.length}</div>
          <div>Edges: {flowBuilderStore.edges.length}</div>
          <div>Drop Active: {droppable.isActiveDroppable ? 'Yes' : 'No'}</div>
          {flowBuilderStore.isConnecting && (
            <div class='text-yellow-600'>Connecting...</div>
          )}
        </div>

        {/* Instructions */}
        {flowBuilderStore.nodes.length === 0 && (
          <div class='absolute inset-0 flex items-center justify-center canvas-instructions'>
            <div class='text-center text-gray-500'>
              <div class='text-lg font-medium mb-2'>
                Welcome to Flow Builder
              </div>
              <div class='text-sm'>
                Drag nodes from the left panel to get started
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
