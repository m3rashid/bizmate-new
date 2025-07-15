import type { ReactNode } from "react";

import type { exportableTables } from "@/lib/constants";

export type PaginationType = {
  limit: number;
  count: number;
  page: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};
export type PaginationResponse<T> = PaginationType & { docs: Array<T> };

export type ID = string;
export type StringBoolean = "on" | "off";
export type ExplicitAndAll<Universe, Partical> = Partical & Exclude<Universe, Partical>;
export type ExplicitAndAllObject<Partical> = Record<ExplicitAndAll<string, Partical>, any>;

export type DbRow = ExplicitAndAllObject<"id">;

export type Option = { value: string; label: ReactNode };

export type ExportableTable = (typeof exportableTables)[number];
