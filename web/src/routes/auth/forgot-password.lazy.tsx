import { createLazyFileRoute } from "@tanstack/react-router";

import { AuthContainer } from "@/components/auth/container";
import { ForgotResetPassword } from "@/components/auth/forgotResetPassword";

export const Route = createLazyFileRoute("/auth/forgot-password")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AuthContainer type="forgotPassword">
      <ForgotResetPassword type="forgotPassword" />
    </AuthContainer>
  );
}
