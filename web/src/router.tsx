import { createRouter, RouterProvider } from '@tanstack/solid-router';
import { routeTree } from './routeTree.gen';

export const router = createRouter({ routeTree });

export function AppChildren() {
  return <RouterProvider router={router} />;
}
