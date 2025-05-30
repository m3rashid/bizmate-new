import PlusIcon from "lucide-solid/icons/plus";
import MinusIcon from "lucide-solid/icons/minus";
import MaximizeIcon from "lucide-solid/icons/maximize";
import { createDroppable, useDragDropContext } from "@thisbeyond/solid-dnd";
import { For, onMount, onCleanup, createSignal, createEffect } from "solid-js";

import { cn } from "@/utils/style";
import { Accordion } from "@/components/ui/accordian";
import { NodeType, Position } from "@/types/flowBuilder";
import { DescriptionList } from "@/components/ui/descriptionList";
import { EdgeRenderer } from "@/components/flowBuilder/edgeRenderer";
import { flowBuilderStore, nodeTemplates } from "@/stores/flowBuilder";
import { FlowNode, getDragOffset, clearDragOffset } from "@/components/flowBuilder/flowNode";

function ConnectionLine(
  props: Readonly<{
    canvasOffset: Position;
    mousePosition: Position;
    startNode: { nodeId: string; handle?: string };
    scale: number;
  }>
) {
  const startNode = flowBuilderStore.nodes.find((n) => n.id === props.startNode.nodeId);
  if (!startNode) return null;

  // Calculate start position based on handle
  let startX = startNode.position.x;
  let startY = startNode.position.y;
  const halfWidth = startNode.size.width / 2;
  const halfHeight = startNode.size.height / 2;

  if (props.startNode.handle === "true") {
    startX = startNode.position.x - halfWidth / 2;
    startY = startNode.position.y + halfHeight;
  } else if (props.startNode.handle === "false") {
    startX = startNode.position.x + halfWidth / 2;
    startY = startNode.position.y + halfHeight;
  } else if (startNode.type !== "start") {
    // Input handle (top)
    startY = startNode.position.y - halfHeight;
  } else {
    // Output handle (bottom)
    startY = startNode.position.y + halfHeight;
  }

  // Adjust for canvas offset and scale
  const adjustedStartX = startX * props.scale + props.canvasOffset.x;
  const adjustedStartY = startY * props.scale + props.canvasOffset.y;

  // Adjust mouse position for scale
  const mouseX = (props.mousePosition.x - props.canvasOffset.x) / props.scale;
  const mouseY = (props.mousePosition.y - props.canvasOffset.y) / props.scale;
  const adjustedMouseX = mouseX * props.scale + props.canvasOffset.x;
  const adjustedMouseY = mouseY * props.scale + props.canvasOffset.y;

  const strokeColor =
    props.startNode.handle === "true" ? "#10b981" : props.startNode.handle === "false" ? "#ef4444" : "#6b7280";

  // Create a curved path
  // const dx = adjustedMouseX - adjustedStartX;
  const dy = adjustedMouseY - adjustedStartY;
  const controlOffset = Math.abs(dy) * 0.5 + 50 * props.scale;
  const cp1x = adjustedStartX;
  const cp1y = adjustedStartY + controlOffset;
  const cp2x = adjustedMouseX;
  const cp2y = adjustedMouseY - controlOffset;
  const pathData = `M ${adjustedStartX} ${adjustedStartY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${adjustedMouseX} ${adjustedMouseY}`;

  return (
    <svg class="absolute inset-0 pointer-events-none" style={{ "z-index": 1000 }}>
      {/* Background path for better visibility */}
      <path d={pathData} stroke="white" stroke-width={4 * props.scale} fill="none" opacity="0.8" />
      {/* Main path */}
      <path
        d={pathData}
        stroke={strokeColor}
        stroke-width={2 * props.scale}
        fill="none"
        stroke-dasharray={`${5 * props.scale},${5 * props.scale}`}
        opacity="0.9"
      />
      {/* Start point */}
      <circle
        cx={adjustedStartX}
        cy={adjustedStartY}
        r={4 * props.scale}
        fill={strokeColor}
        stroke="white"
        stroke-width={2 * props.scale}
        opacity="0.9"
      />
      {/* End point */}
      <circle
        cx={adjustedMouseX}
        cy={adjustedMouseY}
        r={4 * props.scale}
        fill={strokeColor}
        stroke="white"
        stroke-width={2 * props.scale}
        opacity="0.9"
      />
    </svg>
  );
}

export function FlowCanvas() {
  // Use store for scale and offset so they can be shared with DragOverlay
  const scale = () => flowBuilderStore.canvasScale;
  const canvasOffset = () => flowBuilderStore.canvasOffset;

  const [selectedNodeId, setSelectedNodeId] = createSignal<string | null>(null);
  // const [mousePosition, setMousePosition] = createSignal<Position>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = createSignal(false);
  const [dragStart, setDragStart] = createSignal<Position>({ x: 0, y: 0 });
  const [hasDragged, setHasDragged] = createSignal(false);
  const [lastMousePosition, setLastMousePosition] = createSignal({ x: 0, y: 0 });
  const [connectionMousePos, setConnectionMousePos] = createSignal({ x: 0, y: 0 });
  const [minimapScale, setMinimapScale] = createSignal(0.15);
  const [canvasBounds, setCanvasBounds] = createSignal({ width: 0, height: 0, minX: 0, minY: 0, maxX: 0, maxY: 0 });

  let canvasRef: HTMLDivElement | undefined;
  let contentRef: HTMLDivElement | undefined;
  let minimapRef: HTMLDivElement | undefined;
  const droppable = createDroppable("canvas");
  const [, { onDragEnd }] = useDragDropContext()!;

  // Calculate canvas bounds whenever nodes change or viewport moves
  createEffect(() => {
    if (!canvasRef) return;

    const viewportWidth = canvasRef.clientWidth;
    const viewportHeight = canvasRef.clientHeight;
    const offset = canvasOffset();

    // Start with viewport bounds
    let bounds = {
      minX: -offset.x / scale(),
      maxX: (viewportWidth - offset.x) / scale(),
      minY: -offset.y / scale(),
      maxY: (viewportHeight - offset.y) / scale(),
    };

    // Expand bounds to include all nodes
    flowBuilderStore.nodes.forEach((node) => {
      const halfWidth = node.size.width / 2;
      const halfHeight = node.size.height / 2;
      const left = node.position.x - halfWidth;
      const right = node.position.x + halfWidth;
      const top = node.position.y - halfHeight;
      const bottom = node.position.y + halfHeight;

      bounds.minX = Math.min(bounds.minX, left);
      bounds.maxX = Math.max(bounds.maxX, right);
      bounds.minY = Math.min(bounds.minY, top);
      bounds.maxY = Math.max(bounds.maxY, bottom);
    });

    // Add padding
    const padding = 100;
    bounds.minX -= padding;
    bounds.maxX += padding;
    bounds.minY -= padding;
    bounds.maxY += padding;

    const width = bounds.maxX - bounds.minX;
    const height = bounds.maxY - bounds.minY;

    setCanvasBounds({ ...bounds, width, height });

    // Update minimap scale to fit the content
    if (minimapRef) {
      const minimapWidth = minimapRef.clientWidth - 16; // Account for padding
      const minimapHeight = minimapRef.clientHeight - 16;
      const scaleX = minimapWidth / width;
      const scaleY = minimapHeight / height;
      setMinimapScale(Math.min(scaleX, scaleY));
    }
  });

  const handleZoom = (delta: number) => {
    const newScale = Math.min(Math.max(scale() * delta, 0.1), 2);
    flowBuilderStore.setCanvasScale(newScale);
  };

  const resetZoom = () => flowBuilderStore.setCanvasScale(1);

  // Track mouse position for drop calculations and connections
  const handleMouseMove = (e: MouseEvent) => {
    setLastMousePosition({ x: e.clientX, y: e.clientY });

    // Update connection line position if connecting
    if (flowBuilderStore.isConnecting && canvasRef) {
      const rect = canvasRef.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setConnectionMousePos({ x, y });
    }

    if (isDragging()) {
      const deltaX = e.clientX - dragStart().x;
      const deltaY = e.clientY - dragStart().y;

      // Mark that we've actually dragged if movement is significant
      if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) setHasDragged(true);

      const currentOffset = canvasOffset();
      flowBuilderStore.setCanvasOffset({ x: currentOffset.x + deltaX, y: currentOffset.y + deltaY });
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  // Handle canvas panning and selection
  const handleMouseDown = (e: MouseEvent) => {
    if (e.target === canvasRef || (e.target as HTMLElement).classList.contains("canvas-background")) {
      setIsDragging(true);
      setHasDragged(false);
      setDragStart({ x: e.clientX, y: e.clientY });
      if (canvasRef) canvasRef.style.cursor = "grabbing";
    }
  };

  const handleMouseUp = (e: MouseEvent) => {
    if (isDragging()) {
      setIsDragging(false);
      if (canvasRef) canvasRef.style.cursor = "grab";

      // If we didn't actually drag and clicked on the canvas, clear the selection
      if (!hasDragged() && e.target === canvasRef) flowBuilderStore.clearSelection();
      setHasDragged(false);
    }
  };

  // Handle zoom with mouse wheel
  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) {
      // Zoom
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      const newScale = Math.min(Math.max(scale() * delta, 0.1), 2);

      // Get mouse position relative to canvas
      const rect = canvasRef!.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Calculate new offset to zoom towards mouse position
      const currentOffset = canvasOffset();
      const newOffset = {
        x: mouseX - ((mouseX - currentOffset.x) * newScale) / scale(),
        y: mouseY - ((mouseY - currentOffset.y) * newScale) / scale(),
      };

      flowBuilderStore.setCanvasScale(newScale);
      flowBuilderStore.setCanvasOffset(newOffset);
    } else {
      // Pan
      const currentOffset = canvasOffset();
      flowBuilderStore.setCanvasOffset({
        x: currentOffset.x - e.deltaX,
        y: currentOffset.y - e.deltaY,
      });
    }
  };

  // Handle canvas click to add nodes and clear selection
  const handleCanvasClick = (e: MouseEvent) => {
    // Only clear selection if clicking directly on canvas background
    if (e.target === canvasRef || (e.target as HTMLElement).classList.contains("canvas-background")) {
      setSelectedNodeId(null);
      flowBuilderStore.clearSelection(); // Clear store selection too
      flowBuilderStore.cancelConnection();
    }
  };

  // Handle node movement
  const handleNodeMove = (nodeId: string, position: Position) => {
    flowBuilderStore.updateNodePosition(nodeId, position);
  };

  // Handle node selection
  const handleNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    flowBuilderStore.selectNode(nodeId); // Update store selection
  };

  // Handle node deletion
  const handleNodeDelete = (nodeId: string) => {
    flowBuilderStore.deleteNode(nodeId);
    setSelectedNodeId(null);
  };

  onMount(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  });

  onCleanup(() => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  });

  // Handle drop events - support both new nodes and existing node repositioning
  onDragEnd((event: any) => {
    const { draggable, droppable: drop } = event;

    // Only handle drops on this canvas
    if (!canvasRef || !draggable?.id || !drop || drop.id !== "canvas") return;

    const dragId = draggable.id as string;
    const rect = canvasRef.getBoundingClientRect();
    const currentOffset = canvasOffset();
    const currentScale = scale();
    const mousePos = lastMousePosition();

    if (dragId.startsWith("node-")) {
      // Moving an existing node - account for drag offset and center positioning
      const nodeId = dragId.replace("node-", "");
      const dragOffset = getDragOffset(dragId);
      const node = flowBuilderStore.nodes.find((n) => n.id === nodeId);

      if (node) {
        // Calculate position accounting for:
        // 1. Where the user clicked on the node (dragOffset)
        // 2. Center-based positioning (node uses center coordinates)
        // 3. Canvas offset and scale
        const position: Position = {
          x: (mousePos.x - rect.left - currentOffset.x - dragOffset.x + node.size.width / 2) / currentScale,
          y: (mousePos.y - rect.top - currentOffset.y - dragOffset.y + node.size.height / 2) / currentScale,
        };

        handleNodeMove(nodeId, position);
      }

      // Clean up the drag offset
      clearDragOffset(dragId);
    } else {
      // Adding a new node from palette - position at cursor (center-based)
      const nodeType = dragId as NodeType;
      const template = nodeTemplates.find((t) => t.type === nodeType);

      if (template) {
        // Calculate position accounting for canvas offset and scale
        const position: Position = {
          x: (mousePos.x - rect.left - currentOffset.x) / currentScale,
          y: (mousePos.y - rect.top - currentOffset.y) / currentScale,
        };

        flowBuilderStore.addNode(nodeType, position);
      }
    }
  });

  return (
    <div
      ref={(el) => {
        canvasRef = el;
        droppable(el);
      }}
      class={cn("relative w-full h-full overflow-hidden cursor-grab bg-gray-50", isDragging() ? "cursor-grabbing" : "")}
      onMouseDown={handleMouseDown}
      onWheel={handleWheel}
      onClick={handleCanvasClick}
    >
      {/* Grid Background */}
      <div
        class="canvas-background absolute inset-0"
        style={{
          "background-image":
            "radial-gradient(#e5e7eb 1px, transparent 1px), radial-gradient(#e5e7eb 1px, transparent 1px)",
          "background-size": "20px 20px",
          "background-position": `${canvasOffset().x}px ${canvasOffset().y}px`,
          transform: `scale(${scale()})`,
          "transform-origin": "0 0",
        }}
      />

      {/* Edges Layer - Outside transformed container */}
      <EdgeRenderer
        edges={flowBuilderStore.edges}
        nodes={flowBuilderStore.nodes}
        offset={canvasOffset()}
        scale={scale()}
      />

      {/* Canvas Content */}
      <div
        ref={contentRef}
        class="canvas-content relative"
        style={{
          transform: `translate(${canvasOffset().x}px, ${canvasOffset().y}px) scale(${scale()})`,
          "transform-origin": "0 0",
        }}
      >
        {/* Nodes Layer */}
        <For each={flowBuilderStore.nodes}>
          {(node) => (
            <FlowNode
              node={node}
              isSelected={selectedNodeId() === node.id}
              onSelect={() => handleNodeSelect(node.id)}
              onDelete={() => handleNodeDelete(node.id)}
              onMove={(position: Position) => handleNodeMove(node.id, position)}
            />
          )}
        </For>
      </div>

      {/* Connection Line */}
      {flowBuilderStore.isConnecting && (
        <ConnectionLine
          scale={scale()}
          canvasOffset={canvasOffset()}
          mousePosition={connectionMousePos()}
          startNode={flowBuilderStore.connectionStart!}
        />
      )}

      {/* Canvas Info */}
      <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm text-gray-600 shadow-sm pointer-events-auto select-none cursor-auto">
        <Accordion
          class="border-0"
          defaultOpenIndex={0}
          items={{
            class: "border-0",
            title: "Canvas Info",
            buttonClass: "border-0 px-0 py-1.5 min-w-32",
            content: (
              <DescriptionList
                listClass="mt-0 gap-0 border-0"
                data={[
                  { left: "Scale", right: `${Math.round(scale() * 100)}%` },
                  { left: "Nodes", right: flowBuilderStore.nodes.length },
                  { left: "Edges", right: flowBuilderStore.edges.length },
                  { left: "Drop Active", right: droppable.isActiveDroppable ? "Yes" : "No" },
                  ...(flowBuilderStore.isConnecting ? [{ left: "Connecting", right: "Yes" }] : []),
                ]}
              />
            ),
          }}
        />
      </div>

      {/* Zoom Controls */}
      <div class="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-sm">
        <button onClick={() => handleZoom(0.9)} class="p-1 hover:bg-gray-100 rounded-md text-gray-600" title="Zoom Out">
          <MinusIcon size={18} />
        </button>
        <button onClick={resetZoom} class="p-1 hover:bg-gray-100 rounded-md text-gray-600" title="Reset Zoom">
          <MaximizeIcon size={18} />
        </button>
        <button onClick={() => handleZoom(1.1)} class="p-1 hover:bg-gray-100 rounded-md text-gray-600" title="Zoom In">
          <PlusIcon size={18} />
        </button>
      </div>

      {/* Minimap */}
      <div
        ref={minimapRef}
        class="absolute bottom-4 right-4 w-48 h-32 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm overflow-hidden"
      >
        <div class="relative w-full h-full">
          {/* Content Container */}
          <div
            class="absolute inset-2"
            style={{
              transform: `scale(${minimapScale()})`,
              "transform-origin": "top left",
            }}
          >
            {/* Nodes and Viewport Container */}
            <div
              class="absolute"
              style={{
                width: `${canvasBounds().width}px`,
                height: `${canvasBounds().height}px`,
                transform: `translate(${-canvasBounds().minX}px, ${-canvasBounds().minY}px)`,
              }}
            >
              {/* Canvas Bounds Indicator */}
              <div class="absolute inset-0 border border-gray-300/50 rounded" />

              {/* Nodes */}
              <For each={flowBuilderStore.nodes}>
                {(node) => (
                  <div
                    class={cn(
                      "absolute border-2 rounded-md transition-colors",
                      selectedNodeId() === node.id ? "border-blue-800 bg-blue-50" : "border-gray-500 bg-gray-50"
                    )}
                    style={{
                      width: `${node.size.width}px`,
                      height: `${node.size.height}px`,
                      left: `${node.position.x - node.size.width / 2}px`,
                      top: `${node.position.y - node.size.height / 2}px`,
                    }}
                  />
                )}
              </For>

              {/* Viewport Indicator */}
              <div
                class="absolute border-2 border-blue-800/50 bg-blue-500/10"
                style={{
                  width: `${(canvasRef?.clientWidth || 0) / scale()}px`,
                  height: `${(canvasRef?.clientHeight || 0) / scale()}px`,
                  transform: `translate(${-canvasOffset().x + canvasBounds().minX}px, ${
                    -canvasOffset().y + canvasBounds().minY
                  }px)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      {flowBuilderStore.nodes.length === 0 && (
        <div class="canvas-instructions absolute inset-0 flex items-center justify-center text-gray-400 select-none pointer-events-none">
          Drag nodes from the palette to start building your flow
        </div>
      )}
    </div>
  );
}
