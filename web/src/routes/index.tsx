import { createFileRoute } from '@tanstack/solid-router';

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <h1>Route Component</h1>
    </div>
  );
}
