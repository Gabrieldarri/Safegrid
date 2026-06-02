import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updatePost } from '@/features/posts/services/postsService';

type UpdatePostInput = {
  postId: string;
  content: string;
  content_type: string;
};

type UseUpdatePostOptions = {
  onSuccess?: () => void;
};

export function useUpdatePost(options?: UseUpdatePostOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, content, content_type }: UpdatePostInput) =>
      updatePost(postId, { content, content_type }),
    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({ queryKey: ['posts'] });
      await queryClient.invalidateQueries({
        queryKey: ['post', variables.postId],
      });
      options?.onSuccess?.();
    },
  });
}
