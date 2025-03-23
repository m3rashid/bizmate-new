import { children, JSXElement } from 'solid-js';

import { Header } from './header';

export function PageContainer(props: { children: JSXElement }) {
  const ch = children(() => props.children);

  return (
    <>
      <Header />
      <main class='px-2 sm:px-4'>{ch()}</main>
    </>
  );
}
