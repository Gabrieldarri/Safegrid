import { persistObservable } from '@legendapp/state/persist';
import { persistPluginQuery } from '@legendapp/state/persist-plugins/query';
import { queryClient } from '@/clients/queryClient';
import { evictPersistedObservable } from '@/lib/clearPersistedObservable';
import { getLocations } from '../services/locationsService';
import type { Location } from '../types/locationType';

export function locationsQueryOptions(userId: string) {
  return {
    queryKey: ['locations', userId] as const,
    queryFn: async () => ({ data: await getLocations() }),
  };
}

/**
 * Per-user persisted observable that bridges the existing Supabase locations
 * read through React Query (so invalidateQueries still drives refetch) while
 * Legend-State persists the result locally for offline reads.
 *
 * Payload is wrapped in `{ data }` so the observable is an object (which exposes
 * the persistence `state` and avoids array type constraints). The local plugin
 * (AsyncStorage) is configured globally in
 * `src/features/auth/state/initPersist.ts`.
 */
function createLocations(userId: string) {
  return persistObservable<{ data: Location[] }>(
    { data: [] },
    {
      local: `locations-${userId}`,
      // The query bridge is read-only: optimistic local writes must NOT be
      // pushed back through it (writes go through React Query paused mutations).
      remote: { readonly: true },
      pluginRemote: persistPluginQuery({
        queryClient,
        query: locationsQueryOptions(userId),
      }),
    },
  );
}

type LocationsObservable = ReturnType<typeof createLocations>;

const locationsCache = new Map<string, LocationsObservable>();

export function getLocations$(userId: string): LocationsObservable {
  let observer = locationsCache.get(userId);
  if (!observer) {
    observer = createLocations(userId);
    locationsCache.set(userId, observer);
  }
  return observer;
}

export async function clearMapObservables(userId: string) {
  await evictPersistedObservable(locationsCache, userId, `locations-${userId}`);
}
