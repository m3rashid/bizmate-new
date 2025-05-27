import { For } from 'solid-js';
import { createDraggable } from '@thisbeyond/solid-dnd';
import Play from 'lucide-solid/icons/play';
import Square from 'lucide-solid/icons/square';
import GitBranch from 'lucide-solid/icons/git-branch';
import { nodeTemplates } from '@/stores/flowBuilder';
import { NodeTemplate } from '@/types/flowBuilder';
import { cn } from '@/utils/style';

interface DraggableNodeProps {
  template: NodeTemplate;
}

function DraggableNode(props: DraggableNodeProps) {
  const draggable = createDraggable(props.template.type);

  // Get the icon component based on template type
  const getIconComponent = () => {
    switch (props.template.type) {
      case 'start':
        return Play;
      case 'end':
        return Square;
      case 'conditional':
        return GitBranch;
      default:
        return Square;
    }
  };

  const IconComponent = getIconComponent();

  return (
    <div
      ref={draggable}
      class={cn(
        'flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg shadow-sm',
        'hover:shadow-md hover:border-gray-300 cursor-grab active:cursor-grabbing',
        'transition-all duration-200 select-none',
        draggable.isActiveDraggable ? 'opacity-50' : 'opacity-100'
      )}
    >
      <div class='flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 rounded-md'>
        <IconComponent size={16} class='text-blue-600' />
      </div>
      <div class='flex-1 min-w-0'>
        <div class='font-medium text-gray-900'>{props.template.label}</div>
        <div class='text-sm text-gray-500 capitalize'>
          {props.template.type} node
        </div>
      </div>
    </div>
  );
}

export function NodePalette() {
  return (
    <div class='h-full flex flex-col'>
      <div class='p-4 border-b border-gray-200 bg-white'>
        <h2 class='text-lg font-semibold text-gray-900'>Node Palette</h2>
        <p class='text-sm text-gray-600 mt-1'>Drag nodes to the canvas</p>
      </div>

      <div class='flex-1 p-4 overflow-y-auto'>
        <div class='space-y-3'>
          <For each={nodeTemplates}>
            {(template) => <DraggableNode template={template} />}
          </For>
        </div>
      </div>

      <div class='p-4 border-t border-gray-200 bg-gray-50'>
        <div class='text-xs text-gray-500'>
          <div class='font-medium mb-1'>Instructions:</div>
          <ul class='space-y-1'>
            <li>• Drag nodes to canvas</li>
            <li>• Click nodes to connect</li>
            <li>• Select to edit properties</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
