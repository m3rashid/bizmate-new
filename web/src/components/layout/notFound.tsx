import { cn } from "@/lib/utils";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-lg">Page not found</p>
    </div>
  );
}

export function Unauthorized(props: Readonly<{ title?: string; message?: string; className?: string }>) {
  return (
    <div className={cn("flex gap-4 flex-col items-center justify-center h-screen", props.className)}>
      <h1 className="text-4xl font-bold">{props.title ?? "401"}</h1>
      <p className="text-lg">{props.message ?? "Unauthorized"}</p>
    </div>
  );
}
