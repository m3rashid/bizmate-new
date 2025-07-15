import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { AuthType } from "@/components/auth/container";

export function ForgotResetPassword(
  props: Readonly<{ type: Extract<AuthType, "forgotPassword" | "resetPassword"> }>,
) {
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.stopPropagation();

    try {
      setLoading(true);
      const values = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());
      console.log(values);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-4">
      <Input type="email" name="email" />

      <Button disabled={loading} type="submit">
        {props.type === "forgotPassword" ? "Forgot Password" : "Reset Password"}
      </Button>
    </form>
  );
}
