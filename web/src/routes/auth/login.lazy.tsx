import { createLazyFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/auth/form";
import { AuthContainer } from "@/components/auth/container";

export const Route = createLazyFileRoute("/auth/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AuthContainer type="login">
      <AuthForm type="login" />
    </AuthContainer>
  );
}
