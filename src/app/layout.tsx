'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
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
        <GoogleAnalytics gaId="G-K5DQ259S4B" />
      </head>
      <body className="w-full h-full overflow-y-scroll">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

import { Providers } from './providers';
import { ColorSchemeScript } from '@mantine/core';
