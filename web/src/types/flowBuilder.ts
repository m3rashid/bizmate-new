import { JSX } from "solid-js";
import { type LucideProps } from "lucide-solid";

export type Position = {
  x: number;
  y: number;
};

export type Size = {
  width: number;
  height: number;
};

export type NodeType = "start" | "end" | "conditional" | "action";

export type BaseNode = {
  id: string;
  size: Size;
  label: string;
  type: NodeType;
  position: Position;
  data: Record<string, any>;
  icon: (props: LucideProps) => JSX.Element;
};

export type StartNode = BaseNode & {
  type: "start";
  data: {
    description?: string;
  };
};

export type EndNode = BaseNode & {
  type: "end";
  data: {
    description?: string;
  };
};

export type ConditionalNode = BaseNode & {
  type: "conditional";
  data: {
    condition: string;
    trueLabel?: string;
    falseLabel?: string;
  };
};

export type ActionNode = BaseNode & {
  type: "action";
  data: {
    description?: string;
  };
};

export type FlowNodeType = StartNode | EndNode | ConditionalNode | ActionNode;

export type Edge = {
  id: string;
  source: string;
  target: string;
  label?: string;
  sourceHandle?: string;
  targetHandle?: string;
  type?: "default" | "true" | "false";
};

export type Workflow = {
  id: string;
  name: string;
  edges: Edge[];
  nodes: FlowNodeType[];
  createdAt: string;
  updatedAt: string;
  description?: string;
  viewport: { x: number; y: number; zoom: number };
};

export type NodeTemplate = {
  type: NodeType;
  label: string;
  defaultSize: Size;
  description: string;
  defaultData: Record<string, any>;
  icon: (props: LucideProps) => JSX.Element;
};

export type DragItem = {
  nodeId?: string;
  nodeType?: NodeType;
  template?: NodeTemplate;
  type: "node-template" | "existing-node";
};
