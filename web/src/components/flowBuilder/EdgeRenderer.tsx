import { For, createMemo } from 'solid-js';
import { Edge, FlowNode, Position } from '@/types/flowBuilder';

interface EdgeRendererProps {
  edges: Edge[];
  nodes: FlowNode[];
  offset: Position;
}

export function EdgeRenderer(props: EdgeRendererProps) {
  // Calculate the actual handle position for a node
  const getHandlePosition = (
    node: FlowNode,
    handle?: string,
    isSource: boolean = true
  ): Position => {
    const nodeX = node.position.x;
    const nodeY = node.position.y;
    const halfWidth = node.size.width / 2;
    const halfHeight = node.size.height / 2;

    if (isSource) {
      // Source handle positions (outputs)
      if (handle === 'true') {
        // True handle (bottom-left for conditional nodes)
        return {
          x: nodeX - halfWidth / 2,
          y: nodeY + halfHeight,
        };
      } else if (handle === 'false') {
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
    // const dx = end.x - start.x;
    const dy = end.y - start.y;

    // Control points for the curve
    const controlOffset = Math.abs(dy) * 0.5 + 50;
    const cp1x = start.x;
    const cp1y = start.y + controlOffset;
    const cp2x = end.x;
    const cp2y = end.y - controlOffset;

    return `M ${start.x} ${start.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${end.x} ${end.y}`;
  };

  // Create a memoized function for edge calculations to ensure reactivity
  const edgeElements = createMemo(() => {
    return props.edges
      .map((edge) => {
        const sourceNode = props.nodes.find((n) => n.id === edge.source);
        const targetNode = props.nodes.find((n) => n.id === edge.target);

        if (!sourceNode || !targetNode) return null;

        // Get actual handle positions - these will be reactive to node position changes
        const sourcePos = getHandlePosition(
          sourceNode,
          edge.sourceHandle,
          true
        );
        const targetPos = getHandlePosition(
          targetNode,
          edge.targetHandle,
          false
        );

        // Determine color based on edge type
        const color =
          edge.type === 'true'
            ? '#10b981'
            : edge.type === 'false'
            ? '#ef4444'
            : '#6b7280';

        // Determine arrow marker based on edge type
        const markerEnd =
          edge.type === 'true'
            ? 'url(#arrowhead-true)'
            : edge.type === 'false'
            ? 'url(#arrowhead-false)'
            : 'url(#arrowhead)';

        // Create curved path
        const pathData = createCurvedPath(sourcePos, targetPos);

        // Calculate midpoint for label
        const midX = (sourcePos.x + targetPos.x) / 2;
        const midY = (sourcePos.y + targetPos.y) / 2;

        return {
          edge,
          sourcePos,
          targetPos,
          color,
          markerEnd,
          pathData,
          midX,
          midY,
        };
      })
      .filter(Boolean);
  });

  return (
    <div class='absolute inset-0 pointer-events-none' style={{ 'z-index': 0 }}>
      <svg class='w-full h-full overflow-visible'>
        <defs>
          {/* Arrow markers for different colors */}
          <marker
            id='arrowhead'
            markerWidth='10'
            markerHeight='7'
            refX='9'
            refY='3.5'
            orient='auto'
            markerUnits='strokeWidth'
          >
            <polygon
              points='0 0, 10 3.5, 0 7'
              fill='#6b7280'
              class='transition-colors duration-200'
            />
          </marker>

          <marker
            id='arrowhead-true'
            markerWidth='10'
            markerHeight='7'
            refX='9'
            refY='3.5'
            orient='auto'
            markerUnits='strokeWidth'
          >
            <polygon points='0 0, 10 3.5, 0 7' fill='#10b981' />
          </marker>

          <marker
            id='arrowhead-false'
            markerWidth='10'
            markerHeight='7'
            refX='9'
            refY='3.5'
            orient='auto'
            markerUnits='strokeWidth'
          >
            <polygon points='0 0, 10 3.5, 0 7' fill='#ef4444' />
          </marker>
        </defs>

        <For each={edgeElements()}>
          {(edgeData) => {
            if (!edgeData) return null;

            const {
              edge,
              sourcePos,
              // targetPos,
              color,
              markerEnd,
              pathData,
              midX,
              midY,
            } = edgeData;

            return (
              <g>
                {/* Main path */}
                <path
                  d={pathData}
                  stroke={color}
                  stroke-width='2'
                  fill='none'
                  marker-end={markerEnd}
                  class='transition-all duration-200'
                />

                {/* Invisible wider path for easier clicking */}
                <path
                  d={pathData}
                  stroke='transparent'
                  stroke-width='12'
                  fill='none'
                  class='cursor-pointer hover:stroke-gray-300 hover:stroke-opacity-30'
                  onClick={() => {
                    // TODO: Handle edge selection
                    console.log('Edge clicked:', edge.id);
                  }}
                />

                {/* Edge label */}
                {edge.label && (
                  <text
                    x={midX}
                    y={midY}
                    text-anchor='middle'
                    dominant-baseline='middle'
                    class='fill-gray-600 text-xs font-medium pointer-events-none'
                    style={{
                      filter: 'drop-shadow(0 1px 2px rgba(255, 255, 255, 0.8))',
                    }}
                  >
                    {edge.label}
                  </text>
                )}

                {/* Handle type indicators for conditional edges */}
                {edge.sourceHandle && (
                  <circle
                    cx={sourcePos.x}
                    cy={sourcePos.y}
                    r='3'
                    fill={color}
                    class='pointer-events-none'
                  />
                )}
              </g>
            );
          }}
        </For>
      </svg>
    </div>
  );
}
