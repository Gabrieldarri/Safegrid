import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

export const APP_QUERY_ROOTS = [
  'contacts',
  'agreements',
  'community',
  'locations',
  'posts',
  'profile',
] as const;

export const COMMUNITY_QUERY_ROOTS = [
  'contacts',
  'agreements',
  'community',
] as const;

export function useRefreshAppData(
  queryRoots: readonly string[] = APP_QUERY_ROOTS,
) {
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await Promise.all(
        queryRoots.map((key) =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      );
    } finally {
      setIsRefreshing(false);
    }
  }, [queryClient, queryRoots]);

  return { isRefreshing, refresh };
}
