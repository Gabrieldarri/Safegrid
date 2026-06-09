import { useMutation } from '@tanstack/react-query';
import {
  postsMutationKeys,
  type UpdatePostInput,
} from '@/features/posts/mutations';
import type { Post } from '@/features/posts/types/postType';

type UseUpdatePostOptions = {
  onSuccess?: () => void;
};

export function useUpdatePost(options?: UseUpdatePostOptions) {
  const mutation = useMutation<Post, Error, UpdatePostInput>({
    mutationKey: postsMutationKeys.updatePost,
  });

  return {
    ...mutation,
    mutate: (data: UpdatePostInput) => {
      mutation.mutate(data);
      // onSuccess waits for the server, so it won't fire while offline. Run
      // after the synchronous optimistic onMutate in setMutationDefaults instead.
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
