import { queryClient } from '@/clients/queryClient';
import { authSession$ } from '@/features/auth/state/auth$';
import {
  fallbackDisplayName,
  upsertProfileAnonymous,
  type ProfileRow,
} from '@/features/profile/services/profile';
import { getProfile$ } from '@/features/profile/state/profileObservables';
import { profileMutationKeys } from './keys';

export type ToggleAnonymousInput = { isAnonymous: boolean };

type ProfileContext = { userId?: string; previous?: ProfileRow | null };

function currentUser() {
  return authSession$.session.peek()?.user;
}

/**
 * Drop paused profile-toggle mutations so spamming offline (or toggling after an app
 * restart with a persisted queue) doesn't accumulate N upserts for one boolean.
 * The observable already holds the latest value; only one server sync is needed.
 */
export function coalescePendingProfileToggleMutations() {
  const cache = queryClient.getMutationCache();
  for (const mutation of cache.findAll({
    mutationKey: profileMutationKeys.toggleAnonymous,
  })) {
    if (mutation.state.isPaused) {
      cache.remove(mutation);
    }
  }
}

/**
 * Resumable mutation default for the anonymous toggle. Registered at startup
 * (outside React) so a paused offline toggle resumes after an app restart. The
 * optimistic update is applied directly to the profile observable; the server
 * write runs through React Query and reconciles via invalidate-on-settled.
 */
queryClient.setMutationDefaults(profileMutationKeys.toggleAnonymous, {
  scope: { id: 'profile-toggle' },
  mutationFn: async ({ isAnonymous }: ToggleAnonymousInput) => {
    const user = currentUser();
    if (!user) throw new Error('No authenticated user found.');

    const { data, error } = await upsertProfileAnonymous({
      userId: user.id,
      isAnonymous,
      fallbackName: fallbackDisplayName(
        user.email ?? '',
        user.user_metadata?.full_name as string | undefined,
      ),
    });
    if (error) throw error;
    return data;
  },
  onMutate: async ({
    isAnonymous,
  }: ToggleAnonymousInput): Promise<ProfileContext> => {
    const userId = currentUser()?.id;
    if (!userId) return {};
    const profile$ = getProfile$(userId);
    const previous = profile$.data.peek();
    profile$.data.set({
      user_id: userId,
      name: previous?.name ?? null,
      is_anonymous: isAnonymous,
    });
    return { userId, previous };
  },
  onError: (_err, _input, context: ProfileContext | undefined) => {
    if (context?.userId && context.previous !== undefined) {
      getProfile$(context.userId).data.set(context.previous);
    }
  },
  onSettled: () => {
    void queryClient.invalidateQueries({ queryKey: ['profile'] });
  },
});
