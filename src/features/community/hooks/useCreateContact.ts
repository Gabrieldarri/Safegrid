import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createContact } from '../services/communityService';

type UseCreateContactOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useCreateContact(options?: UseCreateContactOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createContact,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['contacts'] });
      options?.onSuccess?.();
    },
    onError: options?.onError,
  });
}
