import { observable } from '@legendapp/state';
import type { QueryClient } from '@tanstack/react-query';

/** Unix ms of the last successful fetch or write across the app. */
export const lastFetchedAt$ = observable<number | null>(null);

function touch(timestamp: number) {
  const current = lastFetchedAt$.peek() ?? 0;
  if (timestamp > current) {
    lastFetchedAt$.set(timestamp);
  }
}

/**
 * Keep `lastFetchedAt$` in sync with TanStack Query — one place instead of
 * reading `dateModified` from every Legend-State observable.
 *
 * Only touches on confirmed server activity — not on optimistic/paused writes
 * while offline.
 *
 * - Queries (via `persistPluginQuery`): when a fetch succeeds.
 * - Mutations: when the server confirms the write (`success` only).
 */
export function bindLastFetchedAt(queryClient: QueryClient) {
  queryClient.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated') return;

    const { dataUpdatedAt, status, fetchStatus } = event.query.state;
    if (fetchStatus === 'idle' && status === 'success' && dataUpdatedAt > 0) {
      touch(dataUpdatedAt);
    }
  });

  queryClient.getMutationCache().subscribe((event) => {
    if (event.type !== 'updated' || event.action.type !== 'success') return;

    // Use the success transition time, not `submittedAt` — paused offline
    // mutations keep the original submit time even when the server confirms later.
    touch(Date.now());
  });
}

export function resetLastFetchedAt() {
  lastFetchedAt$.set(null);
}
