import { createSignal } from "solid-js";
import { DragDropProvider, DragDropSensors, DragOverlay, useDragDropContext } from "@thisbeyond/solid-dnd";

import { cn } from "@/utils/style";
import { FlowNodeType } from "@/types/flowBuilder";
import { getNodeStyles } from "@/components/flowBuilder/helpers";
import { FlowCanvas } from "@/components/flowBuilder/flowCanvas";
import { PageContainer } from "@/components/global/pageContainer";
import { NodePalette } from "@/components/flowBuilder/nodePalette";
import { flowBuilderStore, nodeTemplates } from "@/stores/flowBuilder";
import { PropertiesPanel } from "@/components/flowBuilder/propertiesPanel";
import { ResizableVerticalPanes } from "@/components/flowBuilder/resizablePanes";

interface DraggedItem {
  type: "new" | "existing";
  node: FlowNodeType;
}

function FlowBuilderContent() {
  const [draggedItem, setDraggedItem] = createSignal<DraggedItem | null>(null);
  const [, { onDragStart, onDragEnd }] = useDragDropContext()!;

  // Handle drag start to show overlay
  onDragStart((event: any) => {
    const dragId = event.draggable.id as string;

    if (dragId.startsWith("node-")) {
      // Dragging an existing node
      const nodeId = dragId.replace("node-", "");
      const node = flowBuilderStore.nodes.find((n) => n.id === nodeId);
      if (node) setDraggedItem({ type: "existing", node });
    } else {
      // Dragging a new node from palette
      const draggedNodeTemplate = nodeTemplates.find((n) => n.type === dragId);
      if (!draggedNodeTemplate) return;

      const draggedNode: FlowNodeType = {
        id: "",
        data: { condition: "" },
        position: { x: 0, y: 0 },
        icon: draggedNodeTemplate.icon,
        type: draggedNodeTemplate.type,
        label: draggedNodeTemplate.label,
        size: draggedNodeTemplate.defaultSize,
      };

      setDraggedItem({ type: "new", node: draggedNode });
    }
  });

  // Handle drag end to hide overlay
  onDragEnd((_event: any) => {
    setDraggedItem(null);
  });

  return (
    <>
      <ResizableVerticalPanes
        localStoreKey="flow-builder-layout"
        centerPane={<FlowCanvas />}
        leftPane={<NodePalette />}
        leftMinWidth={250}
        leftDefaultWidth={250}
        leftMaxWidth={400}
        rightPane={<PropertiesPanel />}
        rightMinWidth={250}
        rightDefaultWidth={300}
        rightMaxWidth={400}
      />

      <DragOverlay>
        {draggedItem() &&
          (() => {
            const item = draggedItem();
            if (!item) return null;

            if (item.type === "new") {
              // Show overlay for new node from palette - scale according to canvas
              return (
                <div
                  class="flex items-center gap-3 p-3 bg-white border border-gray-300 rounded-lg shadow-lg opacity-90 pointer-events-none"
                  style={{
                    transform: `scale(${flowBuilderStore.canvasScale})`,
                    "transform-origin": "top left",
                  }}
                >
                  <div class="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 rounded-md">
                    <item.node.icon size={16} class="text-blue-600" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="font-medium text-gray-900">{item.node.label}</div>
                    <div class="text-sm text-gray-500 capitalize">{item.node.type} node</div>
                  </div>
                </div>
              );
            } else if (item.type === "existing") {
              // Show overlay for existing node - scale according to canvas
              return (
                <div
                  class={cn(
                    "absolute cursor-pointer select-none opacity-90 pointer-events-none",
                    getNodeStyles(item.node.type)
                  )}
                  style={{
                    width: `${item.node.size.width}px`,
                    height: `${item.node.size.height}px`,
                    transform: `scale(${flowBuilderStore.canvasScale})`,
                    "transform-origin": "top left",
                  }}
                >
                  <div class="h-full flex flex-col items-center justify-center p-2">
                    <div class="flex items-center gap-2 mb-1">
                      <item.node.icon size={16} />
                      <span class="font-medium text-sm">{item.node.label}</span>
                    </div>

                    {item.node.type === "conditional" && (
                      <div class="text-xs text-center opacity-75">{item.node.data.condition || "No condition"}</div>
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
      <div class="h-[calc(100vh-48px)] w-full">
        <DragDropProvider>
          <DragDropSensors />
          <FlowBuilderContent />
        </DragDropProvider>
      </div>
    </PageContainer>
  );
}
