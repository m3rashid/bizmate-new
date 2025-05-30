import { For, createMemo } from "solid-js";
import { Edge, FlowNodeType, Position } from "@/types/flowBuilder";

interface EdgeRendererProps {
  edges: Edge[];
  nodes: FlowNodeType[];
  offset: Position;
  scale: number;
}

export function EdgeRenderer(props: EdgeRendererProps) {
  // Calculate the actual handle position for a node
  const getHandlePosition = (node: FlowNodeType, handle?: string, isSource: boolean = true): Position => {
    const nodeX = node.position.x;
    const nodeY = node.position.y;
    const halfWidth = node.size.width / 2;
    const halfHeight = node.size.height / 2;

    if (isSource) {
      // Source handle positions (outputs)
      if (handle === "true") {
        // True handle (bottom-left for conditional nodes)
        return {
          x: nodeX - halfWidth / 2,
          y: nodeY + halfHeight,
        };
      } else if (handle === "false") {
        // False handle (bottom-right for conditional nodes)
        return {
          x: nodeX + halfWidth / 2,
          y: nodeY + halfHeight,
        };
      } else {
        // Default output handle (bottom-center)
        return {
          x: nodeX,
          y: nodeY + halfHeight,
        };
      }
    } else {
      // Target handle positions (inputs) - always top-center
      return {
        x: nodeX,
        y: nodeY - halfHeight,
      };
    }
  };

  // Create a smooth curved path between two points
  const createCurvedPath = (start: Position, end: Position): string => {
    const dy = end.y - start.y;
    const controlOffset = Math.abs(dy) * 0.5 + 50;
    const cp1x = start.x;
    const cp1y = start.y + controlOffset;
    const cp2x = end.x;
    const cp2y = end.y - controlOffset;

    return `M ${start.x} ${start.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${end.x} ${end.y}`;
  };

  // Create a memoized function for edge calculations to ensure reactivity
  const edgeElements = createMemo(() => {
    const result = props.edges
      .map((edge) => {
        const sourceNode = props.nodes.find((n) => n.id === edge.source);
        const targetNode = props.nodes.find((n) => n.id === edge.target);

        if (!sourceNode || !targetNode) {
          return null;
        }

        // Get actual handle positions
        const sourcePos = getHandlePosition(sourceNode, edge.sourceHandle, true);
        const targetPos = getHandlePosition(targetNode, edge.targetHandle, false);

        // Apply scale and offset
        const adjustedSourcePos = {
          x: sourcePos.x * props.scale + props.offset.x,
          y: sourcePos.y * props.scale + props.offset.y,
        };

        const adjustedTargetPos = {
          x: targetPos.x * props.scale + props.offset.x,
          y: targetPos.y * props.scale + props.offset.y,
        };

        // Determine color based on edge type
        const color = edge.type === "true" ? "#10b981" : edge.type === "false" ? "#ef4444" : "#6b7280";

        // Create curved path
        const pathData = createCurvedPath(adjustedSourcePos, adjustedTargetPos);

        // Calculate midpoint for label
        const midX = (adjustedSourcePos.x + adjustedTargetPos.x) / 2;
        const midY = (adjustedSourcePos.y + adjustedTargetPos.y) / 2;

        return {
          edge,
          sourcePos: adjustedSourcePos,
          targetPos: adjustedTargetPos,
          color,
          pathData,
          midX,
          midY,
        };
      })
      .filter(Boolean);

    return result;
  });

  // Create unique IDs for markers to prevent conflicts when having multiple edge renderers
  const markerId = `marker-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div class="absolute inset-0 pointer-events-none" style={{ "z-index": 0 }}>
      <svg class="w-full h-full overflow-visible">
        <defs>
          {/* Arrow markers for different colors */}
          <marker
            id={`${markerId}-default`}
            viewBox="0 0 10 10"
            markerWidth="6"
            markerHeight="6"
            refX="8"
            refY="5"
            orient="auto-start-reverse"
            markerUnits="strokeWidth"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#6b7280" />
          </marker>

          <marker
            id={`${markerId}-true`}
            viewBox="0 0 10 10"
            markerWidth="6"
            markerHeight="6"
            refX="8"
            refY="5"
            orient="auto-start-reverse"
            markerUnits="strokeWidth"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
          </marker>

          <marker
            id={`${markerId}-false`}
            viewBox="0 0 10 10"
            markerWidth="6"
            markerHeight="6"
            refX="8"
            refY="5"
            orient="auto-start-reverse"
            markerUnits="strokeWidth"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
          </marker>

          {/* White background markers for better visibility */}
          <marker
            id={`${markerId}-bg`}
            viewBox="0 0 10 10"
            markerWidth="7"
            markerHeight="7"
            refX="8"
            refY="5"
            orient="auto-start-reverse"
            markerUnits="strokeWidth"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="white" />
          </marker>
        </defs>

        <For each={edgeElements()}>
          {(edgeData) => {
            if (!edgeData) return null;

            const { edge, sourcePos, color, pathData, midX, midY } = edgeData;

            const markerEnd =
              edge.type === "true"
                ? `url(#${markerId}-true)`
                : edge.type === "false"
                ? `url(#${markerId}-false)`
                : `url(#${markerId}-default)`;

            return (
              <g>
                {/* White background path for better visibility */}
                <path
                  d={pathData}
                  stroke="white"
                  stroke-width={4}
                  fill="none"
                  marker-end={`url(#${markerId}-bg)`}
                  opacity="0.8"
                />

                {/* Main path */}
                <path
                  d={pathData}
                  stroke={color}
                  stroke-width={2}
                  fill="none"
                  marker-end={markerEnd}
                  class="transition-all duration-200"
                />

                {/* Invisible wider path for easier clicking */}
                <path
                  d={pathData}
                  stroke="transparent"
                  stroke-width={12}
                  fill="none"
                  class="cursor-pointer hover:stroke-gray-300 hover:stroke-opacity-30"
                  onClick={() => {
                    // TODO: Handle edge selection
                    console.log("Edge clicked:", edge.id);
                  }}
                />

                {/* Edge label */}
                {edge.label && (
                  <text
                    x={midX}
                    y={midY}
                    text-anchor="middle"
                    dominant-baseline="middle"
                    class="fill-gray-600 text-xs font-medium pointer-events-none"
                    style={{
                      filter: "drop-shadow(0 1px 2px rgba(255, 255, 255, 0.8))",
                      transform: `scale(${props.scale})`,
                      "transform-origin": "center",
                    }}
                  >
                    {edge.label}
                  </text>
                )}

                {/* Handle type indicators for conditional edges */}
                {edge.sourceHandle && (
                  <>
                    {/* White background circle */}
                    <circle cx={sourcePos.x} cy={sourcePos.y} r={4} fill="white" class="pointer-events-none" />
                    {/* Colored circle */}
                    <circle cx={sourcePos.x} cy={sourcePos.y} r={3} fill={color} class="pointer-events-none" />
                  </>
                )}
              </g>
            );
          }}
        </For>
      </svg>
    </div>
  );
}
