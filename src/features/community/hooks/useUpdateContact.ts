import { useMutation } from '@tanstack/react-query';
import { communityMutationKeys } from '../mutations';
import type { UpdateContact } from '../services/communityService';
import type { Contact } from '../types';

type UseUpdateContactOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useUpdateContact(options?: UseUpdateContactOptions) {
  const mutation = useMutation<Contact, Error, UpdateContact>({
    mutationKey: communityMutationKeys.updateContact,
  });

  return {
    ...mutation,
    mutate: (data: UpdateContact) => {
      mutation.mutate(data, { onError: options?.onError });
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
