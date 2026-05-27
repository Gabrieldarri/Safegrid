import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPosts } from '@/features/posts/services/postsService';

export function usePosts() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filterTag = selectedTag === 'Alle' ? null : selectedTag;
  const query = useQuery({
    queryKey: ['posts', filterTag],
    queryFn: () => getPosts({ tag: filterTag }),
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
