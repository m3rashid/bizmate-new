import { useState } from "react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";

import {
  resetPasswordSchema,
  forgotPasswordSchema,
  type ResetPasswordData,
  type ForgotPasswordData,
} from "@/components/auth/validators";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { AuthType } from "@/components/auth/container";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export function ForgotResetPassword(props: Readonly<{ type: Extract<AuthType, "forgotPassword" | "resetPassword"> }>) {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: valibotResolver(props.type === "forgotPassword" ? forgotPasswordSchema : resetPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(data: ForgotPasswordData | ResetPasswordData) {
    console.log(data);
    setLoading(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 mb-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="johndoe@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button disabled={loading} type="submit">
          {props.type === "forgotPassword" ? "Forgot Password" : "Reset Password"}
        </Button>
      </form>
    </Form>
  );
}
