import { resetLastFetchedAt } from '@/state/lastFetchedAt';
import { queryClient } from '@/clients/queryClient';
import { queryPersister } from '@/clients/queryPersister';
import { clearCommunityObservables } from '@/features/community/state/communityObservables';
import { clearMapObservables } from '@/features/map/state/mapObservables';
import { clearPostsObservables } from '@/features/posts/state/postsObservables';
import { clearProfileObservables } from '@/features/profile/state/profileObservables';

/**
 * Wipe all per-user offline data on sign-out so the next account does not see
 * cached reads or queued writes from the previous session.
 */
export async function clearOfflineDataForUser(userId: string) {
  await Promise.all([
    clearCommunityObservables(userId),
    clearMapObservables(userId),
    clearPostsObservables(userId),
    clearProfileObservables(userId),
  ]);
}

export async function clearAppQueryCaches() {
  queryClient.clear();
  await queryPersister.removeClient();
  resetLastFetchedAt();
}
