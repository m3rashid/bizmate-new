import { children, JSXElement } from 'solid-js';
import { Navigate, useLocation } from '@solidjs/router';

import { auth } from '@/stores/auth';
import { Header } from '@/components/global/header';

export function PageContainer(props: { children: JSXElement }) {
  const ch = children(() => props.children);
  const location = useLocation();

  if (auth().isAuthenticated !== undefined && !auth().isAuthenticated) {
    return <Navigate href={`/auth/login?next=${location.pathname}`} />;
  }

  return (
    <>
      <Header />
      <main class='px-2 sm:px-4'>{ch()}</main>
    </>
  );
}
