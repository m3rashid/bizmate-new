import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { PencilIcon, PlusIcon } from "lucide-react";
import { valibotResolver } from "@hookform/resolvers/valibot";

import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogContent,
  DialogDescription,
} from "@/components/ui/dialog";
import { useTheme } from "@/hooks/useTheme";
import {
  colorModeToNumber,
  ThemeColorModeSelector,
  ThemeColorThemeSelector,
} from "@/components/workspace/themeSelector";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCreateWorkspaceMutation, useUpdateWorkspaceMutation } from "@/api/workspace";
import { createWorkspaceSchema, type CreateWorkspaceData, type Workspace } from "@/types/workspace";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";

function CreateUpdateWorkspaceForm(
  props: Readonly<{ closeModalOnSuccess: () => void; closeModalOnCancel: () => void; workspace?: Workspace }>,
) {
  const { mutateAsync: createWorkspace, isPending: isCreating } = useCreateWorkspaceMutation();
  const { mutateAsync: updateWorkspace, isPending: isUpdating } = useUpdateWorkspaceMutation();

  const form = useForm<CreateWorkspaceData>({
    resolver: valibotResolver(createWorkspaceSchema),
    defaultValues: {
      name: props.workspace?.name ?? "",
      color_mode: props.workspace?.color_mode ?? 0,
      description: props.workspace?.description ?? "",
      color_theme: props.workspace?.color_theme ?? "default",
    },
  });

  async function onSubmit(data: CreateWorkspaceData) {
    try {
      if (props.workspace) await updateWorkspace({ ...data, workspaceId: props.workspace.id });
      else await createWorkspace(data);
      props.closeModalOnSuccess();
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
            name="color_mode"
            render={() => (
              <FormItem>
                <FormLabel>Color Mode</FormLabel>
                <FormControl>
                  <ThemeColorModeSelector
                    onChange={(colorMode) => form.setValue("color_mode", colorModeToNumber[colorMode])}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="color_theme"
            render={() => (
              <FormItem>
                <FormLabel>Color Theme</FormLabel>
                <FormControl>
                  <ThemeColorThemeSelector onChange={(theme) => form.setValue("color_theme", theme)} />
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
          <Button
            size="sm"
            type="button"
            variant="outline"
            onClick={props.closeModalOnCancel}
            disabled={isCreating || isUpdating}
          >
            Close
          </Button>
          <Button size="sm" type="submit" disabled={isCreating || isUpdating}>
            {props.workspace ? "Update workspace" : "Create workspace"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export function CreateUpdateWorkspace(props: Readonly<{ workspace?: Workspace }>) {
  const [open, setOpen] = useState(false);
  const { colorMode, theme, setTheme, setColorMode } = useTheme();

  const initialTheme = useRef(theme.id);
  const initialColorMode = useRef(colorMode);

  function onModalOpenChange(toOpen: boolean) {
    setOpen(toOpen);
    // if the user closes the modal without creating a workspace, reset the theme and color mode to the initial values
    if (!toOpen) {
      setTheme(initialTheme.current);
      setColorMode(initialColorMode.current);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onModalOpenChange}>
      <DialogTrigger>
        <div
          className={cn(
            "group flex flex-col h-52 w-52 cursor-pointer select-none items-center justify-center rounded-lg bg-primary/5 p-2.5 shadow-lg ring-2 ring-transparent hover:ring-primary",
            props.workspace ? "gap-4" : "",
          )}
        >
          {props.workspace ? <PencilIcon className="h-12 w-12" /> : <PlusIcon className="h-20 w-20" />}
          {props.workspace ? "Update workspace" : "New workspace"}
        </div>
      </DialogTrigger>

      <DialogContent className="p-4 md:max-w-xl">
        <DialogHeader>
          <DialogTitle>{props.workspace ? "Update workspace" : "Create new workspace"}</DialogTitle>
        </DialogHeader>
        <DialogDescription />

        <CreateUpdateWorkspaceForm
          workspace={props.workspace}
          closeModalOnSuccess={() => setOpen(false)}
          closeModalOnCancel={() => onModalOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
