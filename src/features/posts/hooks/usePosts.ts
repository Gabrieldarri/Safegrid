import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { postTags } from '@/features/posts/constants';
import { getPosts } from '@/features/posts/services/postsService';

type UsePostsOptions = {
  amount?: number;
};

const ALL_TAGS = ['Alle', ...postTags] as const;

export function usePosts(options?: UsePostsOptions) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filterTag = selectedTag === 'Alle' ? null : selectedTag;
  const query = useQuery({
    queryKey: ['posts', filterTag, options?.amount ?? null],
    queryFn: () => getPosts({ tag: filterTag }, options?.amount),
  });

  const posts = useMemo(
    () => query.data?.posts ?? [],
    [query.data],
  );

  const handleTagPress = (tag: string) => {
    setSelectedTag((current) => (current === tag ? null : tag));
  };

  return {
    posts,
    tags: [...ALL_TAGS],
    selectedTag,
    setSelectedTag,
    handleTagPress,
    isLoading: query.isLoading,
  };
}
