import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { PropsWithChildren } from 'react';
import { ViewTransitions } from 'next-view-transitions';

const font = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Bizmate',
  description: 'Bizmate', // TODO: add a description
};

export default function RootLayout(props: Readonly<PropsWithChildren>) {
  return (
    <ViewTransitions>
      <html lang='en'>
        <body className={font.className}>{props.children}</body>
      </html>
    </ViewTransitions>
  );
}
