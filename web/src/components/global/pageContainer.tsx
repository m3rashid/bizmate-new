import { children, JSX } from 'solid-js';

import { Header } from './header';

export function PageContainer(props: { children: JSX.Element }) {
  const c = children(() => props.children);

  return (
    <>
      <Header />
      <main class='px-2 sm:px-4'>{c()}</main>
    </>
  );
}
