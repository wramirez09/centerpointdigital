'use client';

import Analytics from '@/components/Analytics/Analytics';
import '../styles/index.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body className="w-full h-full overflow-y-scroll">
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

import { Providers } from './providers';
import { ColorSchemeScript } from '@mantine/core';
