import { createSignal } from "solid-js";
import PlusIcon from "lucide-solid/icons/plus";
import { maxLength, minLength, object, parse, pipe, string } from "valibot";

import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TextAreaInput } from "@/components/ui/textareaInput";

const createWorkflowSchema = object({
  name: pipe(string(), minLength(3), maxLength(255)),
  description: pipe(string(), maxLength(1024)),
  triggerType: pipe(string(), minLength(3), maxLength(255)),
  actionType: pipe(string(), minLength(3), maxLength(255)),
});

function CreateWorkflowForm(props: Readonly<{ closeModal: () => void }>) {
  async function handleSubmit(e: SubmitEvent) {
    try {
      e.preventDefault();
      const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());
      const data = parse(createWorkflowSchema, formData);
      console.log(data);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form class="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div class="flex flex-col gap-4 p-4">
        <Input name="name" type="name" label="Name" placeholder="BizMate Hero" required />
        <TextAreaInput name="description" label="Description" />
      </div>

      <div class="flex items-center justify-between border-t border-disabledlight p-2">
        <Button size="small" type="button" variant="simple" onClick={props.closeModal}>
          Close
        </Button>
        <Button size="small" type="submit">
          Create workflow
        </Button>
      </div>
    </form>
  );
}

export function CreateWorkflow() {
  const [open, setOpen] = createSignal(false);

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="simple">
        <PlusIcon />
      </Button>

      <Modal open={open()} class="md:max-w-xl" title="Create new workflow" setOpen={() => setOpen(false)}>
        <CreateWorkflowForm closeModal={() => setOpen(false)} />
      </Modal>
    </>
  );
}
