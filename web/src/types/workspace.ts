import {
  pipe,
  string,
  object,
  number,
  nonEmpty,
  optional,
  hexColor,
  minValue,
  maxLength,
  minLength,
  type InferOutput,
} from "valibot";

export const createWorkspaceSchema = object({
  color: pipe(string(), nonEmpty(), hexColor()),
  name: pipe(string(), nonEmpty(), minLength(3), maxLength(15)),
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
