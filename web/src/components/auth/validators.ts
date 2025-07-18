import { pipe, email, string, object, nonEmpty, maxLength, minLength, type InferOutput } from "valibot";

export const loginSchema = object({
  email: pipe(
    string("Email must be a string"),
    nonEmpty("Please enter your email"),
    email("Email must be a valid email address"),
  ),
  password: pipe(
    string("Password must be a string"),
    nonEmpty("Please enter your password"),
    minLength(6, "Password must have 6 characters or more"),
  ),
});

export type LoginData = InferOutput<typeof loginSchema>;

export const registerSchema = object({
  ...loginSchema.entries,
  name: pipe(
    string("Name must be a string"),
    nonEmpty("Please enter your name"),
    minLength(3, "Name must have 3 to 18 characters"),
    maxLength(18, "Name must have 3 to 18 characters"),
  ),
});

export type RegisterData = InferOutput<typeof registerSchema>;

export const forgotPasswordSchema = object({
  email: pipe(
    string("Email must be a string"),
    nonEmpty("Please enter your email"),
    email("Email must be a valid email address"),
  ),
});

export type ForgotPasswordData = InferOutput<typeof forgotPasswordSchema>;

export const resetPasswordSchema = object({
  ...forgotPasswordSchema.entries,
  password: pipe(
    string("Password must be a string"),
    nonEmpty("Please enter your password"),
    minLength(6, "Password must have 6 characters or more"),
  ),
});

export type ResetPasswordData = InferOutput<typeof resetPasswordSchema>;
