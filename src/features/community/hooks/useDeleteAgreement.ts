import { useMutation } from '@tanstack/react-query';
import { communityMutationKeys } from '../mutations';

type UseDeleteAgreementOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useDeleteAgreement(options?: UseDeleteAgreementOptions) {
  const mutation = useMutation<void, Error, string>({
    mutationKey: communityMutationKeys.deleteAgreement,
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
