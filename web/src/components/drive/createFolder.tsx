import { toast } from "sonner";
import { useCallback } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";

import {
  createDriveSchema,
  useCreateDriveFolderNodeMutation,
  type CreateDriveFolderNodeMutationData,
} from "@/api/drive";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogTitle, DialogHeader, DialogContent, DialogDescription } from "@/components/ui/dialog";

function CreateDriveFolderForm(props: Readonly<{ closeModal: () => void; parentId?: number }>) {
  const { mutateAsync: createDriveFolderNode, isPending } = useCreateDriveFolderNodeMutation();

  const form = useForm<CreateDriveFolderNodeMutationData>({
    resolver: valibotResolver(createDriveSchema),
    defaultValues: { name: "", parentId: props.parentId },
  });

  async function handleCreate(data: CreateDriveFolderNodeMutationData) {
    try {
      const res = await createDriveFolderNode(data);
      if (!res?.ok) throw new Error("Failed to create folder");

      props.closeModal();
      form.reset();
    } catch (err: any) {
      console.error(err);
      toast.error("Failed to create folder");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleCreate)}>
        <FormField
          name="name"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex items-center justify-between gap-2 mt-6">
          <Button variant="outline" size="sm" onClick={props.closeModal}>
            Cancel
          </Button>
          <Button size="sm" type="submit" disabled={isPending}>
            {isPending ? <Loader2 className="size-4 animate-spin" /> : "Create"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export function CreateDriveFolderModal(
  props: Readonly<{ open: boolean; onOpenChange: (open: boolean) => void; parentId?: number }>,
) {
  const handleCancel = useCallback(() => {
    props.onOpenChange(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Folder</DialogTitle>
        </DialogHeader>
        <DialogDescription />

        <CreateDriveFolderForm closeModal={handleCancel} parentId={props.parentId} />
      </DialogContent>
    </Dialog>
  );
}
