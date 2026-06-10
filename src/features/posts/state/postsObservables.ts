import { persistObservable } from '@legendapp/state/persist';
import { persistPluginQuery } from '@legendapp/state/persist-plugins/query';
import { queryClient } from '@/clients/queryClient';
import { evictPersistedObservable } from '@/lib/clearPersistedObservable';
import { getPosts } from '../services/postsService';
import type { Post } from '../types/postType';

/**
 * Per-user persisted observable holding the full (unfiltered) community post
 * list. Tag filtering and `amount` limiting are done client-side in usePosts,
 * so a single cached list works offline and gives one source of truth for
 * optimistic create/update/delete.
 *
 * The query bridge keeps React Query as the fetcher/invalidator; Legend-State
 * persists the result to AsyncStorage (configured globally in
 * `src/features/auth/state/initPersist.ts`) for offline reads.
 */
function createPosts(userId: string) {
  return persistObservable<{ data: Post[] }>(
    { data: [] },
    {
      local: `posts-${userId}`,
      // Read-only bridge: optimistic local writes must NOT be pushed back
      // through it (writes go through React Query paused mutations).
      remote: { readonly: true },
      pluginRemote: persistPluginQuery({
        queryClient,
        query: {
          queryKey: ['posts', userId],
          queryFn: async () => ({ data: (await getPosts()).posts }),
        },
      }),
    },
  );
}

type PostsObservable = ReturnType<typeof createPosts>;

const postsCache = new Map<string, PostsObservable>();

export function getPosts$(userId: string): PostsObservable {
  let observer = postsCache.get(userId);
  if (!observer) {
    observer = createPosts(userId);
    postsCache.set(userId, observer);
  }
  return observer;
}

export async function clearPostsObservables(userId: string) {
  await evictPersistedObservable(postsCache, userId, `posts-${userId}`);
}
