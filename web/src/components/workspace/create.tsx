import { parse } from 'valibot';
import { createSignal } from 'solid-js';
import PlusIcon from 'lucide-solid/icons/plus';

import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCreateWorkspaceMutation } from '@/api/workspace';
import { createWorkspaceSchema } from '@/types/workspace';
import { TextAreaInput } from '@/components/ui/textareaInput';

function CreateWorkspaceForm(props: Readonly<{ closeModal: () => void }>) {
  const wsMutation = useCreateWorkspaceMutation();

  async function handleSubmit(e: SubmitEvent) {
    try {
      e.preventDefault();
      const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());
      const data = parse(createWorkspaceSchema, formData);
      const res = await wsMutation.mutateAsync(data);
      props.closeModal();
      console.log(res);
    } catch (err) {
      console.error(err);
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
          disabled={wsMutation.isPending}
          onClick={props.closeModal}
        >
          Close
        </Button>
        <Button size='small' type='submit' disabled={wsMutation.isPending}>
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
