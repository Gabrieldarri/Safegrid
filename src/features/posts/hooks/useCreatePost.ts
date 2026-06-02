import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPost } from '@/features/posts/services/postsService';

type UseCreatePostOptions = {
  onSuccess?: () => void;
};

export function useCreatePost(options?: UseCreatePostOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['posts'] });
      options?.onSuccess?.();
    },
  });
}
