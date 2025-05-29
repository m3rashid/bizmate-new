import { email, type InferOutput, minValue, nonEmpty, number, object, pipe, string } from "valibot";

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
