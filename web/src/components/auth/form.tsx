import { toast } from "sonner";
import { useState } from "react";
import { EyeIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useLocation, useNavigate } from "@tanstack/react-router";

import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import type { AuthType } from "@/components/auth/container";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { loginSchema, registerSchema, type LoginData, type RegisterData } from "@/components/auth/validators";

export function AuthForm(props: Readonly<{ type: Extract<AuthType, "login" | "register"> }>) {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { loginUser, registerUser } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<LoginData | RegisterData>({
    resolver: valibotResolver(props.type === "login" ? loginSchema : registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  async function onSubmit(data: LoginData | RegisterData) {
    try {
      setLoading(true);
      const success =
        props.type === "login"
          ? await loginUser(data.email, data.password)
          : await registerUser(data.email, data.password, (data as any).name);

      if (success) {
        if (props.type === "login") toast.success("Welcome", { description: "You are logged in" });
        else toast.success("You account was created");
        navigate({ to: location.search.next ?? "/", replace: true });
      }
    } catch (err) {
      console.error(err);
      if (props.type === "login") toast.error("Could not log you in", { description: "Please try again later" });
      else toast.error("Could not create your account", { description: "Please try again later" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 mb-4">
        {props.type === "register" ? (
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ) : null}

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="johndoe@bizmate.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <div className="flex items-center gap-2 border rounded-md focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]">
                  <Input
                    placeholder="Shhhh...."
                    type={showPassword ? "text" : "password"}
                    className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    {...field}
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => setShowPassword((prev) => !prev)}>
                    <EyeIcon className="w-4 h-4" />
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button disabled={loading} type="submit">
          {props.type === "login" ? "Login" : "Register"}
        </Button>
      </form>
    </Form>
  );
}
