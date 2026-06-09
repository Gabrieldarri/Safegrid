import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      // Cache must outlive GC so it can be restored from disk after a cold start.
      gcTime: 1000 * 60 * 60 * 24,
      networkMode: 'online',
    },
    mutations: {
      networkMode: 'online',
    },
  },
});
