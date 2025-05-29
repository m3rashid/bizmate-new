import { createSignal } from "solid-js";
import Play from "lucide-solid/icons/play";
import { createStore } from "solid-js/store";
import Square from "lucide-solid/icons/square";
import Circle from "lucide-solid/icons/circle";
import GitBranch from "lucide-solid/icons/git-branch";
import { FlowNodeType, Edge, Workflow, NodeType, Position, NodeTemplate } from "@/types/flowBuilder";

// Node templates for the left panel
export const nodeTemplates: NodeTemplate[] = [
  {
    type: "start",
    label: "Start",
    icon: Play,
    description: "Start the workflow",
    defaultData: { description: "" },
    defaultSize: { width: 120, height: 60 },
  },
  {
    type: "end",
    label: "End",
    icon: Square,
    description: "End the workflow",
    defaultData: { description: "" },
    defaultSize: { width: 120, height: 60 },
  },
  {
    type: "conditional",
    label: "Conditional",
    icon: GitBranch,
    description: "Conditional node",
    defaultData: { condition: "", trueLabel: "Yes", falseLabel: "No" },
    defaultSize: { width: 150, height: 80 },
  },
  {
    type: "action",
    label: "Process",
    icon: Circle,
    description: "Process node",
    defaultData: { description: "" },
    defaultSize: { width: 120, height: 60 },
  },
];

interface FlowBuilderState {
  workflow: Workflow;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  isDragging: boolean;
  dragOffset: Position;
  viewport: Position & { zoom: number };
}

const initialWorkflow: Workflow = {
  id: "workflow-1",
  name: "New Workflow",
  description: "",
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const [flowState, setFlowState] = createStore<FlowBuilderState>({
  workflow: initialWorkflow,
  selectedNodeId: null,
  selectedEdgeId: null,
  isDragging: false,
  dragOffset: { x: 0, y: 0 },
  viewport: { x: 0, y: 0, zoom: 1 },
});

const [isConnecting, setIsConnecting] = createSignal(false);
const [connectionStart, setConnectionStart] = createSignal<{ nodeId: string; handle?: string } | null>(null);

// Helper function to generate unique IDs
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const flowBuilderStore = {
  get state() {
    return flowState;
  },

  get workflow() {
    return flowState.workflow;
  },

  get nodes() {
    return flowState.workflow.nodes;
  },

  get edges() {
    return flowState.workflow.edges;
  },

  get selectedNode() {
    return flowState.selectedNodeId ? flowState.workflow.nodes.find((n) => n.id === flowState.selectedNodeId) : null;
  },

  get selectedEdge() {
    return flowState.selectedEdgeId ? flowState.workflow.edges.find((e) => e.id === flowState.selectedEdgeId) : null;
  },

  get isConnecting() {
    return isConnecting();
  },

  get connectionStart() {
    return connectionStart();
  },

  addNode: (type: NodeType, position: Position) => {
    const template = nodeTemplates.find((t) => t.type === type);
    if (!template) return;

    const newNode: FlowNodeType = {
      id: generateId(),
      type,
      position,
      icon: template.icon,
      label: template.label,
      size: template.defaultSize,
      data: { ...template.defaultData },
    } as FlowNodeType;

    setFlowState("workflow", "nodes", (prev) => [...prev, newNode]);
    setFlowState("workflow", "updatedAt", new Date().toISOString());
    setFlowState("selectedNodeId", newNode.id);
  },

  updateNode: (nodeId: string, updates: Partial<FlowNodeType>) => {
    const nodeIndex = flowState.workflow.nodes.findIndex((n) => n.id === nodeId);
    if (nodeIndex !== -1) {
      setFlowState("workflow", "nodes", nodeIndex, updates);
    }
    setFlowState("workflow", "updatedAt", new Date().toISOString());
  },

  deleteNode: (nodeId: string) => {
    setFlowState("workflow", "nodes", (prev) => prev.filter((n) => n.id !== nodeId));
    setFlowState("workflow", "edges", (prev) => prev.filter((e) => e.source !== nodeId && e.target !== nodeId));
    if (flowState.selectedNodeId === nodeId) {
      setFlowState("selectedNodeId", null);
    }
    setFlowState("workflow", "updatedAt", new Date().toISOString());
  },

  moveNode: (nodeId: string, position: Position) => {
    const nodeIndex = flowState.workflow.nodes.findIndex((n) => n.id === nodeId);
    if (nodeIndex !== -1) {
      setFlowState("workflow", "nodes", nodeIndex, "position", position);
    }
  },

  addEdge: (source: string, target: string, sourceHandle?: string, targetHandle?: string) => {
    const existingEdge = flowState.workflow.edges.find(
      (e) =>
        e.source === source && e.target === target && e.sourceHandle === sourceHandle && e.targetHandle === targetHandle
    );

    if (existingEdge) return;

    const newEdge: Edge = {
      id: generateId(),
      source,
      target,
      sourceHandle,
      targetHandle,
      type: sourceHandle === "true" ? "true" : sourceHandle === "false" ? "false" : "default",
    };

    setFlowState("workflow", "edges", (prev) => [...prev, newEdge]);
    setFlowState("workflow", "updatedAt", new Date().toISOString());
  },

  deleteEdge: (edgeId: string) => {
    setFlowState("workflow", "edges", (prev) => prev.filter((e) => e.id !== edgeId));
    if (flowState.selectedEdgeId === edgeId) {
      setFlowState("selectedEdgeId", null);
    }
    setFlowState("workflow", "updatedAt", new Date().toISOString());
  },

  selectNode: (nodeId: string | null) => {
    setFlowState("selectedNodeId", nodeId);
    setFlowState("selectedEdgeId", null);
  },

  selectEdge: (edgeId: string | null) => {
    setFlowState("selectedEdgeId", edgeId);
    setFlowState("selectedNodeId", null);
  },

  clearSelection: () => {
    setFlowState("selectedNodeId", null);
    setFlowState("selectedEdgeId", null);
  },

  startConnection: (nodeId: string, handle?: string) => {
    setConnectionStart({ nodeId, handle });
    setIsConnecting(true);
  },

  endConnection: (nodeId: string, handle?: string) => {
    const start = connectionStart();
    if (start && start.nodeId !== nodeId) {
      flowBuilderStore.addEdge(start.nodeId, nodeId, start.handle, handle);
    }
    setConnectionStart(null);
    setIsConnecting(false);
  },

  cancelConnection: () => {
    setConnectionStart(null);
    setIsConnecting(false);
  },

  updateWorkflow: (updates: Partial<Workflow>) => {
    setFlowState("workflow", {
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  },

  exportWorkflow: () => {
    return JSON.stringify(flowState.workflow, null, 2);
  },

  importWorkflow: (workflowJson: string) => {
    try {
      const workflow = JSON.parse(workflowJson) as Workflow;
      setFlowState("workflow", workflow);
      setFlowState("selectedNodeId", null);
      setFlowState("selectedEdgeId", null);
    } catch (error) {
      console.error("Failed to import workflow:", error);
    }
  },

  updateViewport: (viewport: { x: number; y: number; zoom: number }) => {
    setFlowState("viewport", viewport);
    setFlowState("workflow", "viewport", viewport);
  },
};
