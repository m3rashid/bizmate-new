import { Show, createSignal } from 'solid-js';
import { flowBuilderStore } from '@/stores/flowBuilder';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TextAreaInput } from '@/components/ui/textareaInput';
import Download from 'lucide-solid/icons/download';
import Trash2 from 'lucide-solid/icons/trash-2';
import Upload from 'lucide-solid/icons/upload';

export function PropertiesPanel() {
  const [workflowName, setWorkflowName] = createSignal(
    flowBuilderStore.workflow.name
  );
  const [workflowDescription, setWorkflowDescription] = createSignal(
    flowBuilderStore.workflow.description || ''
  );

  const selectedNode = () => flowBuilderStore.selectedNode;

  const updateWorkflow = () => {
    flowBuilderStore.updateWorkflow({
      name: workflowName(),
      description: workflowDescription(),
    });
  };

  const updateNodeProperty = (property: string, value: any) => {
    const node = selectedNode();
    if (!node) return;

    if (property.startsWith('data.')) {
      const dataProperty = property.replace('data.', '');
      flowBuilderStore.updateNode(node.id, {
        data: { ...node.data, [dataProperty]: value },
      } as any); // TODO: fix later
    } else {
      flowBuilderStore.updateNode(node.id, { [property]: value });
    }
  };

  const exportWorkflow = () => {
    const json = flowBuilderStore.exportWorkflow();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${workflowName()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importWorkflow = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      flowBuilderStore.importWorkflow(content);
      setWorkflowName(flowBuilderStore.workflow.name);
      setWorkflowDescription(flowBuilderStore.workflow.description || '');
    };
    reader.readAsText(file);
  };

  return (
    <div class='h-full flex flex-col'>
      <div class='p-4 border-b border-gray-200 bg-white'>
        <h2 class='text-lg font-semibold text-gray-900'>Properties</h2>
      </div>

      <div class='flex-1 overflow-y-auto'>
        <Show
          when={selectedNode()}
          fallback={
            <div class='p-4 space-y-6'>
              {/* Workflow Properties */}
              <div>
                <h3 class='text-md font-medium text-gray-900 mb-3'>
                  Workflow Settings
                </h3>
                <div class='space-y-4'>
                  <div>
                    <label class='block text-sm font-medium text-gray-700 mb-1'>
                      Name
                    </label>
                    <Input
                      value={workflowName()}
                      onInput={(e) => setWorkflowName(e.currentTarget.value)}
                      onBlur={updateWorkflow}
                      placeholder='Workflow name'
                    />
                  </div>

                  <div>
                    <label class='block text-sm font-medium text-gray-700 mb-1'>
                      Description
                    </label>
                    <TextAreaInput
                      value={workflowDescription()}
                      onInput={(e: any) =>
                        setWorkflowDescription(e.currentTarget.value)
                      }
                      onBlur={updateWorkflow}
                      placeholder='Workflow description'
                    />
                  </div>
                </div>
              </div>

              {/* Workflow Stats */}
              <div>
                <h3 class='text-md font-medium text-gray-900 mb-3'>
                  Statistics
                </h3>
                <div class='space-y-2 text-sm text-gray-600'>
                  <div class='flex justify-between'>
                    <span>Nodes:</span>
                    <span>{flowBuilderStore.nodes.length}</span>
                  </div>
                  <div class='flex justify-between'>
                    <span>Edges:</span>
                    <span>{flowBuilderStore.edges.length}</span>
                  </div>
                  <div class='flex justify-between'>
                    <span>Created:</span>
                    <span>
                      {new Date(
                        flowBuilderStore.workflow.createdAt
                      ).toLocaleDateString()}
                    </span>
                  </div>
                  <div class='flex justify-between'>
                    <span>Updated:</span>
                    <span>
                      {new Date(
                        flowBuilderStore.workflow.updatedAt
                      ).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div>
                <h3 class='text-md font-medium text-gray-900 mb-3'>Actions</h3>
                <div class='space-y-2'>
                  <Button
                    onClick={exportWorkflow}
                    variant='simple'
                    size='small'
                    class='w-full justify-start'
                  >
                    <Download size={16} class='mr-2' />
                    Export Workflow
                  </Button>

                  <label class='block'>
                    <input
                      type='file'
                      accept='.json'
                      onChange={importWorkflow}
                      class='hidden'
                    />
                    <div class='w-full'>
                      <Button
                        variant='simple'
                        size='small'
                        class='w-full justify-start cursor-pointer'
                      >
                        <Upload size={16} class='mr-2' />
                        Import Workflow
                      </Button>
                    </div>
                  </label>

                  <Button
                    onClick={() => {
                      if (
                        confirm('Are you sure you want to clear the workflow?')
                      ) {
                        flowBuilderStore.updateWorkflow({
                          nodes: [],
                          edges: [],
                          name: 'New Workflow',
                          description: '',
                        });
                        setWorkflowName('New Workflow');
                        setWorkflowDescription('');
                      }
                    }}
                    variant='danger'
                    size='small'
                    class='w-full justify-start'
                  >
                    <Trash2 size={16} class='mr-2' />
                    Clear Workflow
                  </Button>
                </div>
              </div>
            </div>
          }
        >
          {(node) => (
            <div class='p-4 space-y-6'>
              {/* Node Properties */}
              <div>
                <h3 class='text-md font-medium text-gray-900 mb-3'>
                  {node().type.charAt(0).toUpperCase() + node().type.slice(1)}{' '}
                  Node
                </h3>

                <div class='space-y-4'>
                  <div>
                    <label class='block text-sm font-medium text-gray-700 mb-1'>
                      Label
                    </label>
                    <Input
                      value={node().label}
                      onInput={(e) =>
                        updateNodeProperty('label', e.currentTarget.value)
                      }
                      placeholder='Node label'
                    />
                  </div>

                  <Show when={node().type === 'start' || node().type === 'end'}>
                    <div>
                      <label class='block text-sm font-medium text-gray-700 mb-1'>
                        Description
                      </label>
                      <TextAreaInput
                        value={(node().data as any)?.description || ''}
                        onInput={(e: any) =>
                          updateNodeProperty(
                            'data.description',
                            e.currentTarget.value
                          )
                        }
                        placeholder='Node description'
                      />
                    </div>
                  </Show>

                  <Show when={node().type === 'conditional'}>
                    <div>
                      <label class='block text-sm font-medium text-gray-700 mb-1'>
                        Condition
                      </label>
                      <TextAreaInput
                        value={(node().data as any)?.condition || ''}
                        onInput={(e: any) =>
                          updateNodeProperty(
                            'data.condition',
                            e.currentTarget.value
                          )
                        }
                        placeholder='Enter condition logic'
                      />
                    </div>

                    <div class='grid grid-cols-2 gap-2'>
                      <div>
                        <label class='block text-sm font-medium text-gray-700 mb-1'>
                          True Label
                        </label>
                        <Input
                          value={(node().data as any)?.trueLabel || 'Yes'}
                          onInput={(e) =>
                            updateNodeProperty(
                              'data.trueLabel',
                              e.currentTarget.value
                            )
                          }
                          placeholder='True label'
                        />
                      </div>

                      <div>
                        <label class='block text-sm font-medium text-gray-700 mb-1'>
                          False Label
                        </label>
                        <Input
                          value={(node().data as any)?.falseLabel || 'No'}
                          onInput={(e) =>
                            updateNodeProperty(
                              'data.falseLabel',
                              e.currentTarget.value
                            )
                          }
                          placeholder='False label'
                        />
                      </div>
                    </div>
                  </Show>
                </div>
              </div>

              {/* Node Position */}
              <div>
                <h3 class='text-md font-medium text-gray-900 mb-3'>Position</h3>
                <div class='grid grid-cols-2 gap-2'>
                  <div>
                    <label class='block text-sm font-medium text-gray-700 mb-1'>
                      X
                    </label>
                    <Input
                      type='number'
                      value={Math.round(node().position.x)}
                      onInput={(e) =>
                        updateNodeProperty('position', {
                          ...node().position,
                          x: parseInt(e.currentTarget.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label class='block text-sm font-medium text-gray-700 mb-1'>
                      Y
                    </label>
                    <Input
                      type='number'
                      value={Math.round(node().position.y)}
                      onInput={(e) =>
                        updateNodeProperty('position', {
                          ...node().position,
                          y: parseInt(e.currentTarget.value) || 0,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div>
                <h3 class='text-md font-medium text-gray-900 mb-3'>Actions</h3>
                <Button
                  onClick={() => flowBuilderStore.deleteNode(node().id)}
                  variant='danger'
                  size='small'
                  class='w-full justify-start'
                >
                  <Trash2 size={16} class='mr-2' />
                  Delete Node
                </Button>
              </div>
            </div>
          )}
        </Show>
      </div>
    </div>
  );
}
