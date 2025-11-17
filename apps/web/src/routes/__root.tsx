import React, { type ReactNode } from 'react';
import {
  Outlet,
  HeadContent,
  Scripts,
  createRootRoute
} from '@tanstack/react-router';
import { TRPCProvider } from '../trpc';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1'
      },
      {
        title: 'Pinnacle Monorepo – TanStack Start'
      }
    ]
  }),
  component: RootComponent
});

function RootComponent() {
  return (
    <TRPCProvider>
      <RootDocument>
        <Outlet />
      </RootDocument>
    </TRPCProvider>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        <header style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
          <h1>Pinnacle Web (TanStack Start)</h1>
        </header>
        <main style={{ padding: '1rem' }}>{children}</main>
        <Scripts />
      </body>
    </html>
  );
}
