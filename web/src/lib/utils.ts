import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";
import { object, pipe, number, minValue, nullish } from "valibot";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPaginationQueryParamsBase(defaults: Readonly<{ page?: number; limit?: number }>) {
  return object({
    page: nullish(pipe(number(), minValue(1)), defaults.page ?? 1),
    limit: nullish(pipe(number(), minValue(1)), defaults.limit ?? 10),
  });
}
