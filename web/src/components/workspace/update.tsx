import XIcon from 'lucide-solid/icons/x';
import { useParams } from '@solidjs/router';
import CheckIcon from 'lucide-solid/icons/check';
import PencilIcon from 'lucide-solid/icons/pencil';
import Settings2 from 'lucide-solid/icons/settings-2';
import { createEffect, createSignal } from 'solid-js';

import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { type Workspace } from '@/types/workspace';
import { useGetWorkspacesQuery } from '@/api/workspace';
import { TextAreaInput } from '@/components/ui/textareaInput';

function WorkspaceSettingsForm(
  props: Readonly<{
    workspace: Workspace;
    stopEditing: () => void;
    onSave: (data: any) => void;
    onFormRef?: (ref: HTMLFormElement | undefined) => void;
  }>
) {
  let formRef: HTMLFormElement | undefined;

  createEffect(() => {
    props.onFormRef?.(formRef);
  });

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    e.stopPropagation();

    const formValues = Object.fromEntries(
      new FormData(e.target as HTMLFormElement).entries()
    );

    console.log(formValues);
    props.stopEditing();
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} class='space-y-4'>
      <div class='space-y-4'>
        <div>
          <Input
            name='name'
            label='Workspace Name'
            value={props.workspace.name}
          />
        </div>

        <Input
          name='color'
          type='color'
          label='Color'
          value={props.workspace.color}
        />

        <TextAreaInput
          name='description'
          label='Description'
          value={props.workspace.description}
        />
      </div>

      <div class='flex items-center justify-end gap-2 pt-4 border-t border-bordercolor'>
        <Button type='button' variant='simple' onClick={props.stopEditing}>
          Cancel
        </Button>
        <Button type='submit'>Save</Button>
      </div>
    </form>
  );
}

function WorkspaceSettingsView(props: Readonly<{ workspace: Workspace }>) {
  return (
    <div class='flex flex-col gap-6'>
      <div>
        <label class='block text-xs font-medium mb-1 uppercase tracking-wide text-gray-600'>
          Name
        </label>
        <div class='text-lg font-semibold text-textcolor'>
          {props.workspace.name}
        </div>
      </div>

      <div>
        <label class='block text-xs font-medium mb-1 uppercase tracking-wide text-gray-600'>
          Color
        </label>
        <div class='flex items-center gap-3'>
          <div
            class='h-6 w-6 rounded border shadow-sm border-bordercolor'
            style={{ background: props.workspace.color }}
          />
          <span class='text-sm font-mono text-gray-700'>
            {props.workspace.color}
          </span>
        </div>
      </div>

      <div>
        <label class='block text-xs font-medium mb-1 uppercase tracking-wide text-gray-600'>
          Description
        </label>
        <div class='text-sm leading-relaxed whitespace-pre-wrap p-3 rounded border border-bordercolor'>
          {props.workspace.description || (
            <span class='italic text-gray-500'>No description</span>
          )}
        </div>
      </div>
    </div>
  );
}

export function UpdateWorkspace() {
  const params = useParams();
  const wsQuery = useGetWorkspacesQuery();
  const [isEditing, setIsEditing] = createSignal(false);
  const [formRef, setFormRef] = createSignal<HTMLFormElement | undefined>();

  const [workspace, setWorkspace] = createSignal<Workspace | null>(null);
  createEffect(() => {
    if (wsQuery.status && wsQuery.data) {
      setWorkspace(
        wsQuery.data.find((ws) => ws.id === params.workspaceSlug) || null
      );
    }
  });

  const handleSave = (data: any) => {
    console.log('Saving workspace data:', data);
    setIsEditing(false);
  };

  const handleHeaderSave = () => {
    const form = formRef();
    if (form) {
      form.requestSubmit();
    }
  };

  return (
    <div class='min-h-screen p-4 bg-pagebg'>
      <div class='max-w-2xl mx-auto'>
        {workspace() ? (
          <div class='bg-white shadow-sm border rounded-md overflow-hidden border-bordercolor'>
            <div class='px-6 py-2 border-b bg-primary border-bordercolor'>
              <div class='flex items-center justify-between'>
                <div class='flex items-center gap-3'>
                  <Settings2 class='w-5 h-5 text-white' />
                  <div>
                    <h1 class='text-lg font-semibold text-white'>
                      Workspace Settings
                    </h1>
                    <p class='text-white/80 text-sm'>
                      Manage workspace preferences
                    </p>
                  </div>
                </div>

                {isEditing() ? (
                  <div class='flex gap-1'>
                    <button
                      title='Cancel'
                      onClick={() => setIsEditing(false)}
                      class='p-2 cursor-pointer text-white/80 hover:text-white hover:bg-white/20 rounded transition-all duration-200'
                    >
                      <XIcon class='w-4 h-4' />
                    </button>
                    <button
                      title='Save'
                      onClick={handleHeaderSave}
                      class='p-2 cursor-pointer text-white hover:bg-white/20 rounded transition-all duration-200'
                    >
                      <CheckIcon class='w-4 h-4' />
                    </button>
                  </div>
                ) : (
                  <button
                    title='Edit'
                    onClick={() => setIsEditing(true)}
                    class='p-2  cursor-pointer text-white/80 hover:text-white hover:bg-white/20 rounded transition-all duration-200'
                  >
                    <PencilIcon class='w-4 h-4' />
                  </button>
                )}
              </div>
            </div>

            <div class='p-6'>
              {isEditing() ? (
                <WorkspaceSettingsForm
                  onSave={handleSave}
                  onFormRef={setFormRef}
                  workspace={workspace() as Workspace}
                  stopEditing={() => setIsEditing(false)}
                />
              ) : (
                <WorkspaceSettingsView workspace={workspace() as Workspace} />
              )}
            </div>
          </div>
        ) : (
          <div class='flex items-center justify-center min-h-[300px]'>
            <div class='text-center space-y-3'>
              <div class='animate-spin rounded-full h-8 w-8 border-b-2 mx-auto'></div>
              <p class='text-sm text-gray-600'>Loading...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
