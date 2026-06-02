import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteContact } from '../services/communityService';

type UseDeleteContactOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useDeleteContact(options?: UseDeleteContactOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteContact,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['contacts'] });
      options?.onSuccess?.();
    },
    onError: options?.onError,
  });
}
