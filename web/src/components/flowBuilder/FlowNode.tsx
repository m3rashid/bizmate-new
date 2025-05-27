import { createSignal, onMount } from 'solid-js';
import { createDraggable, useDragDropContext } from '@thisbeyond/solid-dnd';
import Circle from 'lucide-solid/icons/circle';
import GitBranch from 'lucide-solid/icons/git-branch';
import Square from 'lucide-solid/icons/square';
import Play from 'lucide-solid/icons/play';
import { FlowNode as FlowNodeType, Position } from '@/types/flowBuilder';
import { flowBuilderStore } from '@/stores/flowBuilder';
import { cn } from '@/utils/style';

interface FlowNodeProps {
  node: FlowNodeType;
  isSelected: boolean;
  onSelect: () => void;
  onMove: (position: Position) => void;
  onDelete: () => void;
}

// Global storage for drag offsets
const dragOffsets = new Map<string, { x: number; y: number }>();

export function FlowNode(props: FlowNodeProps) {
  // Create draggable with a unique ID that includes the node ID and type
  const draggable = createDraggable(`node-${props.node.id}`);
  const [, { onDragStart }] = useDragDropContext()!;

  let nodeRef: HTMLDivElement | undefined;

  const getNodeIcon = () => {
    switch (props.node.type) {
      case 'start':
        return Play;
      case 'end':
        return Square;
      case 'conditional':
        return GitBranch;
      default:
        return Circle;
    }
  };

  const getNodeStyles = () => {
    const baseStyles =
      'border-2 rounded-lg shadow-sm transition-all duration-200';

    switch (props.node.type) {
      case 'start':
        return `${baseStyles} bg-green-50 border-green-300 text-green-800`;
      case 'end':
        return `${baseStyles} bg-red-50 border-red-300 text-red-800`;
      case 'conditional':
        return `${baseStyles} bg-blue-50 border-blue-300 text-blue-800`;
      default:
        return `${baseStyles} bg-gray-50 border-gray-300 text-gray-800`;
    }
  };

  const handleClick = (e: MouseEvent) => {
    e.stopPropagation();
    props.onSelect();
  };

  const handleMouseDown = (e: MouseEvent) => {
    if (nodeRef) {
      const rect = nodeRef.getBoundingClientRect();
      const offsetX = e.clientX - rect.left;
      const offsetY = e.clientY - rect.top;

      // Store the offset for this node
      dragOffsets.set(`node-${props.node.id}`, { x: offsetX, y: offsetY });
    }
  };

  // Handle connection start
  const handleConnectionStart = (e: MouseEvent, handle?: string) => {
    e.stopPropagation();
    e.preventDefault();

    if (flowBuilderStore.isConnecting) {
      // End connection
      flowBuilderStore.endConnection(props.node.id, handle);
    } else {
      // Start connection
      flowBuilderStore.startConnection(props.node.id, handle);
    }
  };

  // Listen for drag start to capture the offset
  onMount(() => {
    onDragStart((event: any) => {
      if (event.draggable.id === `node-${props.node.id}`) {
        // The offset is already stored in handleMouseDown
      }
    });
  });

  const IconComponent = getNodeIcon();
  const isConnecting = flowBuilderStore.isConnecting;
  const connectionStart = flowBuilderStore.connectionStart;

  // Determine which handles to show based on node type
  const showInputHandle = props.node.type !== 'start';
  const showOutputHandle = props.node.type !== 'end';
  const showConditionalHandles = props.node.type === 'conditional';

  return (
    <div
      ref={(el) => {
        nodeRef = el;
        draggable(el);
      }}
      class={cn(
        'absolute cursor-pointer select-none',
        getNodeStyles(),
        props.isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : '',
        draggable.isActiveDraggable ? 'opacity-50' : 'opacity-100',
        isConnecting && connectionStart?.nodeId !== props.node.id
          ? 'ring-2 ring-yellow-400'
          : ''
      )}
      style={{
        left: `${props.node.position.x - props.node.size.width / 2}px`,
        top: `${props.node.position.y - props.node.size.height / 2}px`,
        width: `${props.node.size.width}px`,
        height: `${props.node.size.height}px`,
        'z-index': props.isSelected ? 10 : 1,
      }}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
    >
      {/* Input Handle */}
      {showInputHandle && (
        <div
          class='absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-400 border-2 border-white rounded-full cursor-pointer hover:bg-blue-500 transition-colors'
          onClick={(e) => handleConnectionStart(e)}
          title='Input'
        />
      )}

      {/* Main Content */}
      <div class='h-full flex flex-col items-center justify-center p-2'>
        <div class='flex items-center gap-2 mb-1'>
          <IconComponent size={16} />
          <span class='font-medium text-sm'>{props.node.label}</span>
        </div>

        {props.node.type === 'conditional' && (
          <div class='text-xs text-center opacity-75'>
            {props.node.data.condition || 'No condition'}
          </div>
        )}
      </div>

      {/* Output Handles */}
      {showOutputHandle && !showConditionalHandles && (
        <div
          class='absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-400 border-2 border-white rounded-full cursor-pointer hover:bg-green-500 transition-colors'
          onClick={(e) => handleConnectionStart(e)}
          title='Output'
        />
      )}

      {/* Conditional Output Handles */}
      {showConditionalHandles && (
        <>
          <div
            class='absolute -bottom-2 left-1/4 transform -translate-x-1/2 w-4 h-4 bg-green-400 border-2 border-white rounded-full cursor-pointer hover:bg-green-600 transition-colors'
            onClick={(e) => handleConnectionStart(e, 'true')}
            title='True'
          />
          <div
            class='absolute -bottom-2 right-1/4 transform translate-x-1/2 w-4 h-4 bg-red-400 border-2 border-white rounded-full cursor-pointer hover:bg-red-600 transition-colors'
            onClick={(e) => handleConnectionStart(e, 'false')}
            title='False'
          />
        </>
      )}

      {/* Connection indicator */}
      {isConnecting && connectionStart?.nodeId === props.node.id && (
        <div class='absolute inset-0 border-2 border-yellow-400 rounded-lg animate-pulse' />
      )}
    </div>
  );
}

// Export function to get drag offset for a node
export function getDragOffset(nodeId: string) {
  return dragOffsets.get(nodeId) || { x: 0, y: 0 };
}

// Export function to clear drag offset for a node
export function clearDragOffset(nodeId: string) {
  dragOffsets.delete(nodeId);
}
