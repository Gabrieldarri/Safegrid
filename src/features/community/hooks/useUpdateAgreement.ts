import { useMutation } from '@tanstack/react-query';
import { communityMutationKeys } from '../mutations';
import type { UpdateAgreement } from '../services/communityService';
import type { Agreement } from '../types';

type UseUpdateAgreementOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useUpdateAgreement(options?: UseUpdateAgreementOptions) {
  const mutation = useMutation<Agreement, Error, UpdateAgreement>({
    mutationKey: communityMutationKeys.updateAgreement,
  });

  return {
    ...mutation,
    mutate: (data: UpdateAgreement) => {
      mutation.mutate(data, { onError: options?.onError });
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
