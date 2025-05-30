import { onMount } from "solid-js";
import { createDraggable, useDragDropContext } from "@thisbeyond/solid-dnd";

import { cn } from "@/utils/style";
import { flowBuilderStore } from "@/stores/flowBuilder";
import { FlowNodeType, Position } from "@/types/flowBuilder";
import { getNodeStyles } from "@/components/flowBuilder/helpers";

interface FlowNodeProps {
  node: FlowNodeType;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onMove: (position: Position) => void;
}

// Global storage for drag offsets
const dragOffsets = new Map<string, { x: number; y: number }>();

export function FlowNode(props: FlowNodeProps) {
  // Create draggable with a unique ID that includes the node ID and type
  const draggable = createDraggable(`node-${props.node.id}`);
  const [, { onDragStart }] = useDragDropContext()!;

  let nodeRef: HTMLDivElement | undefined;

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

  const handleHandleClick = (e: MouseEvent, isInput: boolean, handle?: string) => {
    e.stopPropagation();
    e.preventDefault();

    if (isInput) {
      // If we're clicking an input handle and there's an active connection, complete it
      if (flowBuilderStore.isConnecting) {
        flowBuilderStore.endConnection(props.node.id, handle);
      }
    } else {
      // If we're clicking an output handle, start a new connection
      if (!flowBuilderStore.isConnecting) {
        flowBuilderStore.startConnection(props.node.id, handle);
      } else {
        // If we're already connecting and click another output, cancel and start new
        flowBuilderStore.cancelConnection();
        flowBuilderStore.startConnection(props.node.id, handle);
      }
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

  const isConnecting = flowBuilderStore.isConnecting;
  const connectionStart = flowBuilderStore.connectionStart;
  const isValidTarget =
    isConnecting &&
    connectionStart?.nodeId !== props.node.id &&
    props.node.type !== "start" &&
    flowBuilderStore.nodes.find((n) => n.id === connectionStart?.nodeId)?.type !== "end";

  // Determine which handles to show based on node type
  const showInputHandle = props.node.type !== "start";
  const showOutputHandle = props.node.type !== "end";
  const showConditionalHandles = props.node.type === "conditional";

  return (
    <div
      ref={(el) => {
        nodeRef = el;
        draggable(el);
      }}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      class={cn(
        "absolute cursor-pointer select-none",
        getNodeStyles(props.node.type),
        props.isSelected ? "ring-2 ring-blue-500 ring-offset-2" : "",
        draggable.isActiveDraggable ? "opacity-50" : "opacity-100",
        isValidTarget ? "ring-2 ring-yellow-400" : ""
      )}
      style={{
        width: `${props.node.size.width}px`,
        height: `${props.node.size.height}px`,
        "z-index": props.isSelected ? 10 : 1,
        left: `${props.node.position.x - props.node.size.width / 2}px`,
        top: `${props.node.position.y - props.node.size.height / 2}px`,
      }}
    >
      {/* Input Handle */}
      {showInputHandle && (
        <div
          data-handle-type="input"
          data-node-id={props.node.id}
          class={cn(
            "absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 border-2 border-white rounded-full transition-colors",
            isConnecting && connectionStart?.nodeId !== props.node.id
              ? "bg-yellow-400 hover:bg-yellow-500 cursor-pointer"
              : "bg-gray-400 hover:bg-blue-500 cursor-pointer"
          )}
          onClick={(e) => handleHandleClick(e, true)}
          title="Input"
        />
      )}

      {/* Main Content */}
      <div class="h-full flex flex-col items-center justify-center p-2">
        <div class="flex items-center gap-2 mb-1">
          <props.node.icon size={16} />
          <span class="font-medium text-sm">{props.node.label}</span>
        </div>

        {props.node.type === "conditional" && (
          <div class="text-xs text-center opacity-75">{props.node.data.condition || "No condition"}</div>
        )}
      </div>

      {/* Output Handles */}
      {showOutputHandle && !showConditionalHandles && (
        <div
          data-handle-type="output"
          data-node-id={props.node.id}
          class={cn(
            "absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 border-2 border-white rounded-full transition-colors",
            isConnecting && connectionStart?.nodeId === props.node.id
              ? "bg-yellow-400 hover:bg-yellow-500 cursor-pointer"
              : "bg-gray-400 hover:bg-green-500 cursor-pointer"
          )}
          onClick={(e) => handleHandleClick(e, false)}
          title="Output"
        />
      )}

      {/* Conditional Output Handles */}
      {showConditionalHandles && (
        <>
          <div
            data-handle-type="true"
            data-node-id={props.node.id}
            class={cn(
              "absolute -bottom-2 left-1/4 transform -translate-x-1/2 w-4 h-4 border-2 border-white rounded-full transition-colors",
              isConnecting && connectionStart?.nodeId === props.node.id && connectionStart?.handle === "true"
                ? "bg-yellow-400 hover:bg-yellow-500 cursor-pointer"
                : "bg-green-400 hover:bg-green-600 cursor-pointer"
            )}
            onClick={(e) => handleHandleClick(e, false, "true")}
            title="True"
          />
          <div
            data-handle-type="false"
            data-node-id={props.node.id}
            class={cn(
              "absolute -bottom-2 right-1/4 transform translate-x-1/2 w-4 h-4 border-2 border-white rounded-full transition-colors",
              isConnecting && connectionStart?.nodeId === props.node.id && connectionStart?.handle === "false"
                ? "bg-yellow-400 hover:bg-yellow-500 cursor-pointer"
                : "bg-red-400 hover:bg-red-600 cursor-pointer"
            )}
            onClick={(e) => handleHandleClick(e, false, "false")}
            title="False"
          />
        </>
      )}

      {/* Connection indicator */}
      {isConnecting && connectionStart?.nodeId === props.node.id && (
        <div class="absolute inset-0 border-2 border-yellow-400 rounded-lg animate-pulse" />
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
