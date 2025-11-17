import React, { PropsWithChildren, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createTRPCReact } from '@trpc/react-query';
import { httpBatchLink } from '@trpc/client';
import type { AppRouter } from '@pinnacle/api';
import { env } from './env';

export const trpc = createTRPCReact<AppRouter>();

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 30,
        refetchOnWindowFocus: false
      }
    }
  });
}

function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem('auth_token');
}

function createTRPCClient() {
  return trpc.createClient({
    links: [
      httpBatchLink({
        url: env.VITE_TRPC_URL,
        headers() {
          const token = getAuthToken();

          return token
            ? {
              Authorization: `Bearer ${token}`
            }
            : {};
        }
      })
    ]
  });
}

export function TRPCProvider({ children }: PropsWithChildren) {
  const [queryClient] = useState(() => createQueryClient());
  const [trpcClient] = useState(() => createTRPCClient());

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}
