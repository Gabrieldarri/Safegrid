import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getPosts$ } from '@/features/posts/state/postsObservables';
import type { Post } from '@/features/posts/types/postType';

/**
 * Resolves a single post from the cached posts observable instead of a network
 * call, so the edit screen works offline. The full (unfiltered) list is the
 * source of truth, so the post is found regardless of the active tag filter.
 */
export function usePostById(postId: string | undefined, enabled: boolean) {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const post = useSelector<Post | undefined>(() => {
    if (!enabled || !postId || !userId) return undefined;
    return getPosts$(userId).data.get()?.find((item) => item.id === postId);
  });
  const isLoadedLocal = useSelector(() =>
    userId ? getPosts$(userId).state.isLoadedLocal.get() : false,
  );

  const isLoading = enabled && !!postId && !!userId && !isLoadedLocal;
  const notFound = enabled && !!postId && isLoadedLocal && !post;

  return {
    data: post,
    isLoading,
    isError: notFound,
    error: notFound ? new Error('Opslaget blev ikke fundet') : null,
  };
}
