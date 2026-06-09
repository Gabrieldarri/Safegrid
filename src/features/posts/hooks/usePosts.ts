import { useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { postTags } from '@/features/posts/constants';
import { postsMutationKeys } from '@/features/posts/mutations';
import { getPosts$ } from '@/features/posts/state/postsObservables';

type UsePostsOptions = {
  amount?: number;
};

const ALL_TAGS = ['Alle', ...postTags] as const;

export function usePosts(options?: UsePostsOptions) {
  const queryClient = useQueryClient();
  const { session } = useAuth();
  const userId = session?.user?.id;
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const allPosts = useSelector(() =>
    userId ? getPosts$(userId).data.get() : [],
  );
  const isLoadedLocal = useSelector(() =>
    userId ? getPosts$(userId).state.isLoadedLocal.get() : false,
  );

  const filterTag = selectedTag === 'Alle' ? null : selectedTag;

  const posts = useMemo(() => {
    const source = allPosts ?? [];
    const filtered = filterTag
      ? source.filter((post) => post.tag === filterTag)
      : source;
    return options?.amount !== undefined
      ? filtered.slice(0, options.amount)
      : filtered;
  }, [allPosts, filterTag, options?.amount]);

  const handleTagPress = (tag: string) => {
    setSelectedTag((current) => (current === tag ? null : tag));
  };

  const deleteMutation = useMutation<string, Error, string>({
    mutationKey: postsMutationKeys.deletePost,
  });

  const refreshPosts = async () => {
    setIsRefreshing(true);
    try {
      await queryClient.invalidateQueries({ queryKey: ['posts'] });
    } finally {
      setIsRefreshing(false);
    }
  };

  return {
    posts,
    tags: [...ALL_TAGS],
    selectedTag,
    setSelectedTag,
    handleTagPress,
    isLoading: !!userId && !isLoadedLocal,
    isRefreshing,
    refreshPosts,
    handleDeletePost: (postId: string) => deleteMutation.mutate(postId),
    deletingPostId: deleteMutation.variables ?? null,
    isDeletingPost: deleteMutation.isPending,
  };
}
