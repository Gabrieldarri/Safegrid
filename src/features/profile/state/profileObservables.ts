import { persistObservable } from '@legendapp/state/persist';
import { persistPluginQuery } from '@legendapp/state/persist-plugins/query';
import { queryClient } from '@/clients/queryClient';
import { evictPersistedObservable } from '@/lib/clearPersistedObservable';
import { getProfileByUserId, type ProfileRow } from '../services/profile';

/**
 * Per-user persisted observable holding the current user's profile row.
 *
 * Same pattern as the other features: React Query fetches/invalidates via the
 * query bridge, Legend-State persists the result to AsyncStorage (configured
 * globally in `src/features/auth/state/initPersist.ts`) for offline reads.
 *
 * Wrapped as `{ data: ProfileRow | null }` so the observable exposes `.state`
 * (load status) and to satisfy Legend-State's type constraints on nullable
 * payloads.
 */
function createProfile(userId: string) {
  return persistObservable<{ data: ProfileRow | null }>(
    { data: null },
    {
      local: `profile-${userId}`,
      // Read-only bridge: optimistic local writes must NOT push back through it
      // (the toggle goes through React Query paused mutations instead).
      remote: { readonly: true },
      pluginRemote: persistPluginQuery({
        queryClient,
        query: {
          queryKey: ['profile', userId],
          queryFn: async () => {
            const { data, error } = await getProfileByUserId(userId);
            if (error) throw error;
            return { data };
          },
        },
      }),
    },
  );
}

type ProfileObservable = ReturnType<typeof createProfile>;

const profileCache = new Map<string, ProfileObservable>();

export function getProfile$(userId: string): ProfileObservable {
  let obs = profileCache.get(userId);
  if (!obs) {
    obs = createProfile(userId);
    profileCache.set(userId, obs);
  }
  return obs;
}

export async function clearProfileObservables(userId: string) {
  await evictPersistedObservable(profileCache, userId, `profile-${userId}`);
}
