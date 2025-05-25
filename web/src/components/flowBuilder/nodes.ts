import { Node } from 'solid-flow';

export type TemplateNode = Omit<Node, 'id' | 'position'>;

const conditionNode: TemplateNode = {
  inputs: 1,
  outputs: 2,
  data: {
    label: 'Condition',
    content: '',
  },
  actions: { delete: true },
};

const startNode: TemplateNode = {
  inputs: 0,
  outputs: 1,
  data: {
    label: 'Start',
    content: '',
  },
};

const endNode: TemplateNode = {
  inputs: 1,
  outputs: 0,
  data: {
    label: 'End',
    content: '',
  },
};

export const templateNodes: TemplateNode[] = [startNode, endNode, conditionNode];
