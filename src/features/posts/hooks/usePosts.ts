import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { postTags } from '@/features/posts/constants';
import {
  deletePost,
  getPosts,
  type PostsResponse,
} from '@/features/posts/services/postsService';

type UsePostsOptions = {
  amount?: number;
};

const ALL_TAGS = ['Alle', ...postTags] as const;

export function usePosts(options?: UsePostsOptions) {
  const queryClient = useQueryClient();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filterTag = selectedTag === 'Alle' ? null : selectedTag;
  const queryKey = ['posts', filterTag, options?.amount ?? null] as const;

  const query = useQuery({
    queryKey,
    queryFn: () => getPosts({ tag: filterTag }, options?.amount),
  });

  const posts = useMemo(
    () => query.data?.posts ?? [],
    [query.data],
  );

  const handleTagPress = (tag: string) => {
    setSelectedTag((current) => (current === tag ? null : tag));
  };

  const deleteMutation = useMutation({
    mutationFn: async (postId: string) => {
      const { error } = await deletePost(postId);

      if (error) {
        throw error;
      }

      return postId;
    },
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<PostsResponse>(queryKey);

      queryClient.setQueryData<PostsResponse>(queryKey, (current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          posts: current.posts.filter((post) => post.id !== postId),
        };
      });

      return { previous };
    },
    onError: (error, _postId, context) => {
      console.error('[posts] Kunne ikke slette opslag:', error);

      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSettled: () => {
      void query.refetch();
    },
  });

  const refreshPosts = async () => {
    await query.refetch();
  };

  return {
    posts,
    tags: [...ALL_TAGS],
    selectedTag,
    setSelectedTag,
    handleTagPress,
    isLoading: query.isLoading,
    isRefreshing: query.isRefetching && !query.isLoading,
    refreshPosts,
    handleDeletePost: (postId: string) => deleteMutation.mutate(postId),
    deletingPostId: deleteMutation.variables ?? null,
    isDeletingPost: deleteMutation.isPending,
  };
}
