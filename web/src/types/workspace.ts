import {
  type InferOutput,
  minLength,
  minValue,
  nonEmpty,
  number,
  object,
  pipe,
  string,
  maxLength,
  hexColor,
  optional,
} from 'valibot';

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
  slug: string;
  deleted: boolean;
  created_at: Date;
  created_by_id: number;
};
