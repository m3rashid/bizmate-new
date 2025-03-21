import { createRootRoute, Outlet } from '@tanstack/solid-router';

export const Route = createRootRoute({
  component: RootRoute,
});

function RootRoute() {
  return (
    <main class=''>
      <Outlet />
    </main>
  );
}
