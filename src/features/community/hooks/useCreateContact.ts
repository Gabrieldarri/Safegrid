import { useMutation } from '@tanstack/react-query';
import { communityMutationKeys } from '../mutations';
import type { Contact, NewContact } from '../types';

type UseCreateContactOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useCreateContact(options?: UseCreateContactOptions) {
  const mutation = useMutation<Contact, Error, NewContact>({
    mutationKey: communityMutationKeys.createContact,
  });

  return {
    ...mutation,
    mutate: (data: NewContact) => {
      mutation.mutate(data, { onError: options?.onError });
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
