import { useMutation } from '@tanstack/react-query';
import { communityMutationKeys } from '../mutations';
import type { Agreement, NewAgreement } from '../types';

type UseCreateAgreementOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useCreateAgreement(options?: UseCreateAgreementOptions) {
  const mutation = useMutation<Agreement, Error, NewAgreement>({
    mutationKey: communityMutationKeys.createAgreement,
  });

  return {
    ...mutation,
    mutate: (data: NewAgreement) => {
      mutation.mutate(data, { onError: options?.onError });
      // onSuccess waits for the server, so it won't fire while offline. Run
      // after the synchronous optimistic onMutate in setMutationDefaults instead.
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
