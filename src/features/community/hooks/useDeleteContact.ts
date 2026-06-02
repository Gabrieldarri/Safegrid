import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteContact } from '../services/communityService';

type UseDeleteContactOptions = {
  onError?: (error: Error) => void;
};

export function useDeleteContact(options?: UseDeleteContactOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteContact,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
    onError: options?.onError,
  });
}
