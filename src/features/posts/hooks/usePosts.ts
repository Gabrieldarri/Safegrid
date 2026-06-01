import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPosts } from '@/features/posts/services/postsService';

type UsePostsOptions = {
  amount?: number;
};

export function usePosts(options?: UsePostsOptions) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filterTag = selectedTag === 'Alle' ? null : selectedTag;
  const query = useQuery({
    queryKey: ['posts', filterTag, options?.amount ?? null],
    queryFn: () => getPosts({ tag: filterTag }, options?.amount),
  });

  const { posts, tags } = useMemo(
    () => ({
      posts: query.data?.posts ?? [],
      tags: query.data?.tags ?? ['Alle'],
    }),
    [query.data],
  );

  const handleTagPress = (tag: string) => {
    setSelectedTag((current) => (current === tag ? null : tag));
  };

  return {
    posts,
    tags,
    selectedTag,
    setSelectedTag,
    handleTagPress,
    isLoading: query.isLoading,
  };
}
