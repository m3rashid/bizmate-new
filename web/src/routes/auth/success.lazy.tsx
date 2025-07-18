import { toast } from "sonner";
import { useCallback, useEffect } from "react";
import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";

import { useAuthStore } from "@/hooks/useAuth";

export const Route = createLazyFileRoute("/auth/success")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();
  const { getUserAfterOauthSuccess } = useAuthStore();

  const checkSuccess = useCallback(async () => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const token = searchParams.get("token");
      if (!token) throw new Error("Token not found");

      const next = searchParams.get("next");

      const success = await getUserAfterOauthSuccess(token);
      if (!success) throw new Error("User could not be found");
      toast.success("Welcome", { description: "You are logged in" });

      navigate({ to: next ?? "/", replace: true });
    } catch (err) {
      console.error(err);
      toast.error("Could not log you in", { description: "Please try again later" });
      navigate({ to: "/auth/failure", replace: true }); // handle failure param
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    checkSuccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
