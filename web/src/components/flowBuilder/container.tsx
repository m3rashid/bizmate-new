import { Node } from 'solid-flow';
import { Transition } from 'solid-transition-group';
import { children, For, JSXElement, Show } from 'solid-js';

import { Button } from '@/components/ui/button';
import { activeNode, setNodes } from './state';
import { cn } from '@/utils/style';
import { TemplateNode, templateNodes } from './nodes';
import { generateRandomString } from '@/utils/helpers';

function onClickTemplateNode(templateNode: TemplateNode) {
  const newNode: Node = {
    ...templateNode,
    id: generateRandomString(),
    position: { x: 20, y: 20 },
  };

  setNodes((prev) => [...prev, newNode]);
}

export function FlowBuilderContainer(props: Readonly<{ children: JSXElement }>) {
  const ch = children(() => props.children);

  return (
    <main class='flex flex-col'>
      <div class='bg-white h-11 w-screen px-2 sm:px-4 flex items-center justify-between'>
        <h1 class='text-lg font-bold text-gray-900'>Flow Builder</h1>
        <div class='flex gap-2 items-center justify-center'>
          <Button size='small' variant='simple'>
            Export
          </Button>
          <Button size='small' variant='simple'>
            Demo Run
          </Button>
        </div>
      </div>

      <div class='flex flex-row gap-1 pt-1 bg-disabledlight h-[calc(100vh-92px)]'>
        {/* left sidebar */}
        <div class='rounded-tr-md bg-white min-w-80 py-2 overflow-y-auto'>
          <h2 class='px-2 text-lg font-semibold'>Node Palette</h2>
          <div class='px-2 overflow-y-auto mt-4 flex flex-col gap-2'>
            <For each={templateNodes}>
              {(templateNode) => (
                <button
                  onClick={() => onClickTemplateNode(templateNode)}
                  class='w-full flex px-4 py-3 rounded-lg border-2 border-gray-300 hover:border-primary shadow hover:bg-primarylight cursor-pointer'
                >
                  <h4 class='font-semibold'>{templateNode.data.label}</h4>
                </button>
              )}
            </For>
          </div>
        </div>

        {/* main content */}
        <div
          class={cn(
            'flex-1 bg-white rounded-tl-md p-2 overflow-auto',
            activeNode() ? 'rounded-tr-md' : ''
          )}
        >
          {ch()}
        </div>

        {/* rigth sidebar */}
        <Transition>
          <Show when={activeNode()}>
            <div class='rounded-tl-md bg-white min-w-80 py-2'>
              <h2 class='px-2 text-lg font-semibold'>Node Details</h2>
              <div class='px-2 overflow-y-auto'></div>
            </div>
          </Show>
        </Transition>
      </div>
    </main>
  );
}
