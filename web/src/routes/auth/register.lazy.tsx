import { createLazyFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/auth/form";
import { AuthContainer } from "@/components/auth/container";

export const Route = createLazyFileRoute("/auth/register")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AuthContainer type="register">
      <AuthForm type="register" />
    </AuthContainer>
  );
}
