import { useMutation } from '@tanstack/react-query';
import { communityMutationKeys } from '../mutations';

type UseDeleteContactOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useDeleteContact(options?: UseDeleteContactOptions) {
  const mutation = useMutation<void, Error, string>({
    mutationKey: communityMutationKeys.deleteContact,
  });

  return {
    ...mutation,
    mutate: (id: string) =>
      mutation.mutate(id, {
        onSuccess: options?.onSuccess,
        onError: options?.onError,
      }),
  };
}
