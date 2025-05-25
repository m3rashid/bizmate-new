import { FlowBuilderContainer } from '@/components/flowBuilder/container';
import { edges, nodes, setEdges, setNodes } from '@/components/flowBuilder/state';
import { PageContainer } from '@/components/global/pageContainer';
import { Edge, Node, SolidFlow } from 'solid-flow';

function updateEdges(newEdges: Edge[]) {
  setEdges(newEdges);
}

function updateNodes(newNodes: Node[]) {
  setNodes(newNodes);
}

export default function FlowBuilder() {
  return (
    <PageContainer>
      <FlowBuilderContainer>
        <SolidFlow
          nodes={nodes()}
          edges={edges()}
          onNodesChange={updateNodes}
          onEdgesChange={updateEdges}
        />
      </FlowBuilderContainer>
    </PageContainer>
  );
}
