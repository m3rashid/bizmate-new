import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCreateWorkspaceMutation } from "@/api/workspace";
import { createWorkspaceSchema, type CreateWorkspaceData } from "@/types/workspace";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogHeader, DialogTitle, DialogTrigger, DialogContent } from "@/components/ui/dialog";

function CreateWorkspaceForm(props: Readonly<{ closeModal: () => void }>) {
  const { mutateAsync: createWorkspace, isPending } = useCreateWorkspaceMutation();

  const form = useForm<CreateWorkspaceData>({
    resolver: valibotResolver(createWorkspaceSchema),
    defaultValues: { name: "", color: "#f48a8a", description: "" },
  });

  async function onSubmit(data: CreateWorkspaceData) {
    try {
      await createWorkspace(data);
      props.closeModal();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="BizMate Hero" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="color"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Color</FormLabel>
                <FormControl>
                  <Input type="color" defaultValue="#f48a8a" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Description" className="resize-none" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
    </Form>
  );
}

export function CreateWorkspace() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <div className="group flex flex-col h-52 w-52 cursor-pointer select-none items-center justify-center rounded-lg bg-primary/5 p-2.5 shadow-lg ring-2 ring-transparent hover:ring-primary">
          <PlusIcon className="h-20 w-20" />
          New workspace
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
