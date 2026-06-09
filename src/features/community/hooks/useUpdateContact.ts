import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateContact } from '../services/communityService';

type UseUpdateContactOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useUpdateContact(options?: UseUpdateContactOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateContact,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['contacts'] });
      options?.onSuccess?.();
    },
    onError: options?.onError,
  });
}
