import * as Crypto from 'expo-crypto';
import { queryClient } from '@/clients/queryClient';
import { authSession$ } from '@/features/auth/state/auth$';
import { postTags } from '@/features/posts/constants';
import {
  createPost,
  deletePost,
  formatTimestamp,
  updatePost,
} from '@/features/posts/services/postsService';
import { getPosts$ } from '@/features/posts/state/postsObservables';
import type { Post } from '@/features/posts/types/postType';
import { fallbackDisplayName } from '@/features/profile/services/profile';
import { getProfile$ } from '@/features/profile/state/profileObservables';
import { postsMutationKeys } from './keys';

export type CreatePostInput = { content: string; content_type: string };
export type UpdatePostInput = CreatePostInput & { postId: string };

type PostsContext = { userId?: string; previous?: Post[] };

function currentUserId(): string | undefined {
  return authSession$.session.peek()?.user?.id;
}

function tagLabel(contentType: string): string {
  return postTags.includes(contentType as (typeof postTags)[number])
    ? contentType
    : '';
}

/**
 * Resolve the author label for an optimistically created post the same way the
 * server-mapped list does: 'Anonym' when the profile is anonymous, otherwise the
 * profile name, falling back to the session's name/email. Reads from the
 * persisted profile observable so it works offline (the React Query cache may be
 * empty on a cold start).
 */
function currentAuthorName(userId: string): string {
  const user = authSession$.session.peek()?.user;
  const profile = getProfile$(userId).data.peek();

  if (profile?.is_anonymous) {
    return 'Anonym';
  }

  const metadataName = user?.user_metadata?.full_name as string | undefined;
  return (
    profile?.name?.trim() || fallbackDisplayName(user?.email ?? '', metadataName)
  );
}

function invalidatePosts() {
  void queryClient.invalidateQueries({ queryKey: ['posts'] });
}

/**
 * Resumable mutation defaults for posts. Registered at startup (outside React)
 * so paused offline writes can resume after an app restart. Optimistic updates
 * are applied directly to the Legend-State observable, while the server write
 * runs through React Query and reconciles via invalidate-on-settled.
 */
queryClient.setMutationDefaults(postsMutationKeys.createPost, {
  mutationFn: (data: CreatePostInput) => createPost(data),
  onMutate: async (data: CreatePostInput): Promise<PostsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const posts$ = getPosts$(userId);
    const previous = posts$.data.peek() ?? [];
    const label = tagLabel(data.content_type);
    const optimistic: Post = {
      id: Crypto.randomUUID(),
      profileId: null,
      isOwnPost: true,
      badge: label,
      timestamp: formatTimestamp(new Date().toISOString()),
      content: data.content,
      userFullName: currentAuthorName(userId),
      tag: label,
    };
    // List is ordered newest-first, so prepend.
    posts$.data.set([optimistic, ...previous]);
    return { userId, previous };
  },
  onError: (_err, _data, context: PostsContext | undefined) => {
    if (context?.userId && context.previous) {
      getPosts$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidatePosts,
});

queryClient.setMutationDefaults(postsMutationKeys.updatePost, {
  mutationFn: ({ postId, content, content_type }: UpdatePostInput) =>
    updatePost(postId, { content, content_type }),
  onMutate: async (data: UpdatePostInput): Promise<PostsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const posts$ = getPosts$(userId);
    const previous = posts$.data.peek() ?? [];
    const label = tagLabel(data.content_type);
    posts$.data.set(
      previous.map((post) =>
        post.id === data.postId
          ? { ...post, content: data.content, badge: label, tag: label }
          : post,
      ),
    );
    return { userId, previous };
  },
  onError: (_err, _data, context: PostsContext | undefined) => {
    if (context?.userId && context.previous) {
      getPosts$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidatePosts,
});

queryClient.setMutationDefaults(postsMutationKeys.deletePost, {
  mutationFn: async (postId: string) => {
    const { error } = await deletePost(postId);
    if (error) throw error;
    return postId;
  },
  onMutate: async (postId: string): Promise<PostsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const posts$ = getPosts$(userId);
    const previous = posts$.data.peek() ?? [];
    posts$.data.set(previous.filter((post) => post.id !== postId));
    return { userId, previous };
  },
  onError: (_err, _id, context: PostsContext | undefined) => {
    if (context?.userId && context.previous) {
      getPosts$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidatePosts,
});
