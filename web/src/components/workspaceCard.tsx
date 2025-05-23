import { parse } from 'valibot';
import { useNavigate } from '@solidjs/router';
import PlusIcon from 'lucide-solid/icons/plus';
import { createResource, createSignal, For, Match, Switch } from 'solid-js';

import { isUuid } from '@/utils/helpers';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PingLoader } from '@/components/ui/loaders';
import { TextAreaInput } from '@/components/ui/textareaInput';
import { createWorkspace, getWorkspaces } from '@/api/workspace';
import { createWorkspaceSchema, Workspace } from '@/types/workspace';
import { Modal } from './ui/modal';

function WorkspaceCardBg(props: { color: string }) {
  if (!props.color || !props.color.startsWith('#')) return null;
  return (
    <svg width='100%' height='100%' viewBox='0 0 400 400' class='absolute rounded-lg'>
      <rect fill='#fff' width='400' height='400' />
      <g fill-opacity={1}>
        <circle fill={props.color} opacity={0.1} cx='0' cy='400' r='400' />
        <circle fill={props.color} opacity={0.2} cx='0' cy='400' r='300' />
        <circle fill={props.color} opacity={0.3} cx='0' cy='400' r='200' />
        <circle fill={props.color} opacity={0.4} cx='0' cy='400' r='100' />
      </g>
    </svg>
  );
}

function WorkspaceCard(props: Readonly<{ workspace: Workspace }>) {
  const navigate = useNavigate();

  function handleSelectWorkspace() {
    if (!isUuid(props.workspace.slug)) return;
    navigate(`/app/${props.workspace.slug}`);
  }

  return (
    <div
      onClick={handleSelectWorkspace}
      class='relative flex h-52 w-52 cursor-pointer select-none items-center justify-center overflow-hidden rounded-lg bg-white p-2.5 shadow-lg ring-2 ring-gray-100 hover:ring-primary'
    >
      <WorkspaceCardBg color={props.workspace.color} />
      <h3 class='z-50 text-center font-semibold'>{props.workspace.name}</h3>
    </div>
  );
}

export function WorkspaceList() {
  const [workspaces] = createResource('', getWorkspaces);

  return (
    <Switch>
      <Match when={workspaces.loading}>
        <div class='flex h-52 w-52 select-none items-center justify-center'>
          <PingLoader class='mt-8 h-12 w-12 border-8' />
        </div>
      </Match>

      <Match when={workspaces()}>
        <For each={workspaces()}>{(ws) => <WorkspaceCard workspace={ws} />}</For>
      </Match>
    </Switch>
  );
}

function CreateWorkspaceForm(props: Readonly<{ closeModal: () => void }>) {
  const [loading, setLoading] = createSignal(false);

  async function handleSubmit(e: SubmitEvent) {
    try {
      setLoading(true);
      e.preventDefault();
      const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());
      const data = parse(createWorkspaceSchema, formData);
      const res = await createWorkspace(data);
      console.log(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form class='flex flex-col gap-4' onSubmit={handleSubmit}>
      <div class='flex flex-col gap-4 p-4'>
        <Input name='name' type='name' label='Name' placeholder='BizMate Hero' required />
        <Input name='color' type='color' label='Color' default-value='#f48a8a' required />
        <TextAreaInput name='description' label='Description' />
      </div>

      <div class='flex items-center justify-between border-t border-disabledlight p-2'>
        <Button
          size='small'
          type='button'
          variant='simple'
          disabled={loading()}
          onClick={props.closeModal}
        >
          Close
        </Button>
        <Button size='small' type='submit' disabled={loading()}>
          Create workspace
        </Button>
      </div>
    </form>
  );
}

export function CreateWorkspace() {
  const [open, setOpen] = createSignal(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        class='group flex h-52 w-52 cursor-pointer select-none items-center justify-center rounded-lg bg-white p-2.5 shadow-lg ring-2 ring-gray-100 hover:ring-primary'
      >
        <div class='flex flex-col items-center justify-center rounded-lg bg-skeletonLight p-4 group-hover:bg-skeletonDark'>
          <PlusIcon class='h-20 w-20 text-disabled group-hover:text-black' />
          New workspace
        </div>
      </div>

      <Modal
        open={open()}
        class='md:max-w-xl'
        title='Create new workspace'
        setOpen={() => setOpen(false)}
      >
        <CreateWorkspaceForm closeModal={() => setOpen(false)} />
      </Modal>
    </>
  );
}
