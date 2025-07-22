import { toast } from "sonner";
import { useEffect } from "react";
import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createLazyFileRoute("/auth/failure")({
  component: RouteComponent,
});

const errorMap: Record<string, string> = {
  no_state: "Invalid request state",
  exchange_failed: "Token exchange failed for the user",
  user_not_found: "Could not find the user",
  no_primary_email: "Could not find user's email",
};

function RouteComponent() {
  const navigate = useNavigate();

  useEffect(() => {
    const error = new URLSearchParams(window.location.search).get("error");
    if (error) {
      console.log("error", error);
      const message = errorMap[error] ?? "Internal server error";
      toast.error(message);
    }
  }, []);

  return (
    <div className="flex items-center justify-center h-screen">
      <Button onClick={() => navigate({ to: "/auth/login" })}>Go Home</Button>
    </div>
  );
}
