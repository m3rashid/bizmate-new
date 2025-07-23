import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createRoleSchema, useCreateRoleMutation, type CreateRole } from "@/api/hr";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormField, FormControl, FormItem, FormMessage, FormLabel } from "@/components/ui/form";

export function CreateRoleForm(props: Readonly<{ closeModal: () => void }>) {
  const { mutateAsync: createRole } = useCreateRoleMutation();

  const form = useForm<CreateRole>({
    resolver: valibotResolver(createRoleSchema),
    defaultValues: { name: "", description: "", permissions: [] },
  });

  async function onSubmit(data: CreateRole) {
    try {
      await createRole(data);
      props.closeModal();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create role");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormField
          name="name"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          name="description"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* TODO:add field for premissiosn */}

        <div className="flex items-center justify-between gap-2 mt-2">
          <Button variant="outline" type="button" size="sm" onClick={props.closeModal}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Create Role
          </Button>
        </div>
      </form>
    </Form>
  );
}

export function CreateRoleModal(props: Readonly<{ open: boolean; onOpenChange: (open: boolean) => void }>) {
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Role</DialogTitle>
        </DialogHeader>

        <CreateRoleForm closeModal={() => props.onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
