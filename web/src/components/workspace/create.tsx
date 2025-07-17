import { parse } from "valibot";
import { useState } from "react";
import { PlusIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createWorkspaceSchema } from "@/types/workspace";
import { useCreateWorkspaceMutation } from "@/api/workspace";
import { Dialog, DialogHeader, DialogTitle, DialogTrigger, DialogContent } from "@/components/ui/dialog";

function CreateWorkspaceForm(props: Readonly<{ closeModal: () => void }>) {
  const { mutateAsync: createWorkspace, isPending } = useCreateWorkspaceMutation();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    try {
      e.preventDefault();
      const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());
      const data = parse(createWorkspaceSchema, formData);
      await createWorkspace(data);
      props.closeModal();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4">
        <Input name="name" type="name" placeholder="BizMate Hero" required />
        <Input name="color" type="color" defaultValue="#f48a8a" required />
        <Textarea name="description" placeholder="Description" />
      </div>

      <div className="flex items-center justify-between border-t border-disabledlight p-2">
        <Button size="sm" type="button" variant="outline" disabled={isPending} onClick={props.closeModal}>
          Close
        </Button>
        <Button size="sm" type="submit" disabled={isPending}>
          Create workspace
        </Button>
      </div>
    </form>
  );
}

export function CreateWorkspace() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <div className="group flex h-52 w-52 cursor-pointer select-none items-center justify-center rounded-lg bg-white p-2.5 shadow-lg ring-2 ring-gray-100 hover:ring-primary">
          <div className="flex flex-col items-center justify-center rounded-lg bg-skeletonLight p-4 group-hover:bg-skeletonDark">
            <PlusIcon className="h-20 w-20 text-disabled group-hover:text-black" />
            New workspace
          </div>
        </div>
      </DialogTrigger>

      <DialogContent className="p-4 md:max-w-xl">
        <DialogHeader>
          <DialogTitle>Create new workspace</DialogTitle>
        </DialogHeader>

        <CreateWorkspaceForm closeModal={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
