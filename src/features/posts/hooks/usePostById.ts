import { useQuery } from '@tanstack/react-query';
import { getPostById } from '@/features/posts/services/postsService';

export function usePostById(postId: string | undefined, enabled: boolean) {
  return useQuery({
    queryKey: ['post', postId],
    enabled: enabled && !!postId,
    queryFn: () => getPostById(postId!),
  });
}
