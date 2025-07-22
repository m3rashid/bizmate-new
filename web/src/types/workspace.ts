import {
  pipe,
  string,
  object,
  number,
  nonEmpty,
  optional,
  minValue,
  picklist,
  maxValue,
  maxLength,
  minLength,
  type InferOutput,
} from "valibot";

import { themeConfigs } from "@/lib/themes";

export const createWorkspaceSchema = object({
  color_theme: pipe(string(), nonEmpty("Color theme is required"), picklist(themeConfigs.map((theme) => theme.id))),
  color_mode: pipe(number(), minValue(0), maxValue(2)),
  name: pipe(string(), nonEmpty("Name is required"), minLength(3), maxLength(15)),
  description: optional(pipe(string(), maxLength(255))),
});
export type CreateWorkspaceData = InferOutput<typeof createWorkspaceSchema>;

export const updateWorkspaceSchema = object({
  ...createWorkspaceSchema.entries,
  id: pipe(number(), minValue(1)),
});

export type Workspace = InferOutput<typeof updateWorkspaceSchema> & {
  deleted: boolean;
  created_at: Date;
  created_by_id: string;
};

export type WorkspaceInvite = {
  workspace_id: string;
  workspace_name: string;
  email: string;
  status: number;
  created_by_id: string;
};
