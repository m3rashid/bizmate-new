import { createSignal } from 'solid-js';
import { Edge, Node } from 'solid-flow';

type ActiveNode = string | null;
export const [activeNode, setActiveNode] = createSignal<ActiveNode>(null);

export type Graph = {
  nodes: Node[];
  edges: Edge[];
};

export const [nodes, setNodes] = createSignal<Node[]>([
  {
    id: 'node-1',
    position: { x: 50, y: 100 },
    data: {
      content: <p>This is a simple node</p>,
    },
    inputs: 0,
    outputs: 1,
    actions: {
      delete: true,
    },
  },
  {
    id: 'node-2',
    position: { x: 350, y: 100 },
    data: {
      label: 'Node with label',
      content: <p>This is a node with a label</p>,
    },
    inputs: 2,
    outputs: 0,
  },
]);

export const [edges, setEdges] = createSignal<Edge[]>([]);
