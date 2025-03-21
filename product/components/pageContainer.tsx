import { PropsWithChildren } from 'react';
import { Header } from './header';
import { cn } from './utils';

export type PageContainerProps = PropsWithChildren<{ bodyClassName?: string }>;
export function PageContainer(props: PageContainerProps) {
  return (
    <>
      <Header />
      <main className={cn('h-[calc(100vh-48px)] overflow-y-auto bg-white p-2 sm:p-4', props.bodyClassName)}>
        {props.children}
      </main>
    </>
  );
}
