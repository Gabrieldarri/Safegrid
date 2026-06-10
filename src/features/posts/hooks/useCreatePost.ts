import { useMutation } from '@tanstack/react-query';
import {
  postsMutationKeys,
  type CreatePostInput,
} from '@/features/posts/mutations';
import type { Post } from '@/features/posts/types/postType';

type UseCreatePostOptions = {
  onSuccess?: () => void;
};

export function useCreatePost(options?: UseCreatePostOptions) {
  const mutation = useMutation<Post, Error, CreatePostInput>({
    mutationKey: postsMutationKeys.createPost,
  });

  return {
    ...mutation,
    mutate: (data: CreatePostInput) => {
      mutation.mutate(data);
      // onSuccess waits for the server, so it won't fire while offline. Run
      // after the synchronous optimistic onMutate in setMutationDefaults instead.
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
