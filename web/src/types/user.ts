import { email, type InferOutput, minValue, nonEmpty, number, object, pipe, string } from "valibot";

import type { RolePermission } from "@/types/permission";

export const userSchema = object({
  id: pipe(number(), minValue(1)),
  email: pipe(string(), nonEmpty(), email()),
  name: pipe(string(), nonEmpty()),
});

export const userJwtTokenSchema = object({
  ...userSchema.entries,
  exp: pipe(number(), minValue(1)),
  iat: pipe(number(), minValue(1)),
});

export type User = InferOutput<typeof userSchema>;

export type AssetUser = User & {
  deactivated: boolean;
  avatar_url: string;
  provider: string;
};

export type Role = {
  id: number | string;
  name: string;
  description?: string;
  permissions?: RolePermission[];
  workspace_id: number | string;
  created_at: string;
  created_by_id: string | number;
};
