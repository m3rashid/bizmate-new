import { toast } from "sonner";
import { safeParse } from "valibot";
import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";

import {
  loginSchema,
  registerSchema,
  // type LoginData,
  // type RegisterData,
} from "@/components/auth/validators";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
// import { formatValidationIssues } from "@/lib/validator";
import type { AuthType } from "@/components/auth/container";

export function AuthForm(props: Readonly<{ type: Extract<AuthType, "login" | "register"> }>) {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { loginUser, registerUser } = useAuthStore();
  // const [showPassword, setShowPassword] = useState(false);
  // const [errors, setErrors] =
  //   useState<Partial<(typeof props)["type"] extends "login" ? LoginData : RegisterData>>();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.stopPropagation();

    try {
      setLoading(true);
      const formValues = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());

      const res = safeParse(props.type === "login" ? loginSchema : registerSchema, formValues);
      if (!res.success) {
        // const issues = formatValidationIssues(res.issues);
        // if (issues) setErrors(issues);
        toast.warning("Invalid values", { description: "Please resolve the issues" });
        return;
      }

      const success =
        props.type === "login"
          ? await loginUser(res.output.email, res.output.password)
          : await registerUser(res.output.email, res.output.password, (res.output as any).name);

      if (success) {
        if (props.type === "login") {
          toast.success("Welcome", { description: "You are logged in" });
        } else {
          toast.success("You account was created");
        }

        navigate({ to: location.search.next ?? "/", replace: true });
      }
    } catch {
      if (props.type === "login") {
        toast.error("Could not log you in", { description: "Please try again later" });
      } else {
        toast.error("Could not create your account", { description: "Please try again later" });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-4">
      {props.type === "register" ? (
        <Input
          type="text"
          name="name"
          // label="Name"
          placeholder="John Doe"
          // errorText={errors?.name}
        />
      ) : null}

      <Input
        type="email"
        name="email"
        // label="Email"
        // errorText={errors?.email}
        placeholder="johndoe@bizmate.com"
      />

      <Input
        name="password"
        // label="Password"
        placeholder="Shhhh...."
        // errorText={errors?.password}
        // type={showPassword ? "text" : "password"}
        // contentAfter={
        //   <div className="cursor-pointer text-gray-600 hover:text-black">
        //     {showPassword ? (
        //       <Eye onClick={() => setShowPassword(false)} />
        //     ) : (
        //       <EyeClosed onClick={() => setShowPassword(true)} />
        //     )}
        //   </div>
        // }
      />

      <Button disabled={loading} type="submit">
        {props.type === "login" ? "Login" : "Register"}
      </Button>
    </form>
  );
}
