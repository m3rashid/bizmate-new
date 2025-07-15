import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { nullable, object, optional, pipe, string, startsWith } from "valibot";

import type { RouterRootContext } from "@/router";

const searchSchema = object({
  next: optional(nullable(pipe(string(), startsWith("/")))),
  inviteToken: optional(nullable(string())),
  prev: optional(nullable(pipe(string(), startsWith("/")))),
});

export const Route = createFileRoute("/auth")({
  component: RouteComponent,
  validateSearch: searchSchema,
  beforeLoad: (ctx) => {
    const context = ctx.context as RouterRootContext;
    if (context.isAuthenticated) throw redirect({ to: ctx.search.next ?? "/" });
  },
});

function RouteComponent() {
  return (
    <main className="flex w-screen items-center justify-center h-screen">
      <Outlet />
    </main>
  );
}
