import { createSignal } from 'solid-js';
import {
  DragDropProvider,
  DragDropSensors,
  DragOverlay,
  useDragDropContext,
} from '@thisbeyond/solid-dnd';
import { PageContainer } from '@/components/global/pageContainer';
import { ResizablePanes } from '@/components/flowBuilder/ResizablePanes';
import { NodePalette } from '@/components/flowBuilder/NodePalette';
import { FlowCanvas } from '@/components/flowBuilder/FlowCanvas';
import { PropertiesPanel } from '@/components/flowBuilder/PropertiesPanel';
import { NodeType, FlowNode } from '@/types/flowBuilder';
import { flowBuilderStore } from '@/stores/flowBuilder';
import Play from 'lucide-solid/icons/play';
import Square from 'lucide-solid/icons/square';
import GitBranch from 'lucide-solid/icons/git-branch';
import Circle from 'lucide-solid/icons/circle';

interface DraggedItem {
  type: 'new-node' | 'existing-node';
  nodeType?: NodeType;
  node?: FlowNode;
}

function FlowBuilderContent() {
  const [draggedItem, setDraggedItem] = createSignal<DraggedItem | null>(null);
  const [, { onDragStart, onDragEnd }] = useDragDropContext()!;

  // Handle drag start to show overlay
  onDragStart((event: any) => {
    const dragId = event.draggable.id as string;

    if (dragId.startsWith('node-')) {
      // Dragging an existing node
      const nodeId = dragId.replace('node-', '');
      const node = flowBuilderStore.nodes.find((n) => n.id === nodeId);
      if (node) {
        setDraggedItem({ type: 'existing-node', node });
      }
    } else {
      // Dragging a new node from palette
      const nodeType = dragId as NodeType;
      setDraggedItem({ type: 'new-node', nodeType });
    }
  });

  // Handle drag end to hide overlay
  onDragEnd((_event: any) => {
    setDraggedItem(null);
  });

  const getIconComponent = (nodeType: NodeType) => {
    switch (nodeType) {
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

  const getNodeLabel = (nodeType: NodeType) => {
    switch (nodeType) {
      case 'start':
        return 'Start Node';
      case 'end':
        return 'End Node';
      case 'conditional':
        return 'Conditional Node';
      default:
        return 'Node';
    }
  };

  const getNodeStyles = (nodeType: NodeType) => {
    const baseStyles = 'border-2 rounded-lg shadow-lg';

    switch (nodeType) {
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

  return (
    <>
      <ResizablePanes
        leftPane={<NodePalette />}
        centerPane={<FlowCanvas />}
        rightPane={<PropertiesPanel />}
        leftDefaultWidth={300}
        rightDefaultWidth={350}
        leftMinWidth={250}
        rightMinWidth={300}
      />

      <DragOverlay>
        {draggedItem() &&
          (() => {
            const item = draggedItem()!;

            if (item.type === 'new-node' && item.nodeType) {
              // Show overlay for new node from palette
              const IconComponent = getIconComponent(item.nodeType);
              return (
                <div class='flex items-center gap-3 p-3 bg-white border border-gray-300 rounded-lg shadow-lg opacity-90 pointer-events-none'>
                  <div class='flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 rounded-md'>
                    <IconComponent size={16} class='text-blue-600' />
                  </div>
                  <div class='flex-1 min-w-0'>
                    <div class='font-medium text-gray-900'>
                      {getNodeLabel(item.nodeType)}
                    </div>
                    <div class='text-sm text-gray-500 capitalize'>
                      {item.nodeType} node
                    </div>
                  </div>
                </div>
              );
            } else if (item.type === 'existing-node' && item.node) {
              // Show overlay for existing node
              const node = item.node;
              const IconComponent = getIconComponent(node.type);
              return (
                <div
                  class={`absolute cursor-pointer select-none opacity-90 pointer-events-none ${getNodeStyles(
                    node.type
                  )}`}
                  style={{
                    width: `${node.size.width}px`,
                    height: `${node.size.height}px`,
                  }}
                >
                  <div class='h-full flex flex-col items-center justify-center p-2'>
                    <div class='flex items-center gap-2 mb-1'>
                      <IconComponent size={16} />
                      <span class='font-medium text-sm'>{node.label}</span>
                    </div>

                    {node.type === 'conditional' && (
                      <div class='text-xs text-center opacity-75'>
                        {node.data.condition || 'No condition'}
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            return null;
          })()}
      </DragOverlay>
    </>
  );
}

export default function FlowBuilder() {
  return (
    <PageContainer>
      <div class='h-[calc(100vh-4rem)] w-full'>
        <DragDropProvider>
          <DragDropSensors />
          <FlowBuilderContent />
        </DragDropProvider>
      </div>
    </PageContainer>
  );
}
