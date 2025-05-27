export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export type NodeType = 'start' | 'end' | 'conditional';

export interface BaseNode {
  id: string;
  type: NodeType;
  position: Position;
  size: Size;
  label: string;
  data: Record<string, any>;
}

export interface StartNode extends BaseNode {
  type: 'start';
  data: {
    description?: string;
  };
}

export interface EndNode extends BaseNode {
  type: 'end';
  data: {
    description?: string;
  };
}

export interface ConditionalNode extends BaseNode {
  type: 'conditional';
  data: {
    condition: string;
    trueLabel?: string;
    falseLabel?: string;
  };
}

export type FlowNode = StartNode | EndNode | ConditionalNode;

export interface Edge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  label?: string;
  type?: 'default' | 'true' | 'false';
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: FlowNode[];
  edges: Edge[];
  viewport: {
    x: number;
    y: number;
    zoom: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface NodeTemplate {
  type: NodeType;
  label: string;
  icon: string;
  defaultData: Record<string, any>;
  defaultSize: Size;
}

export interface DragItem {
  type: 'node-template' | 'existing-node';
  nodeType?: NodeType;
  nodeId?: string;
  template?: NodeTemplate;
}
