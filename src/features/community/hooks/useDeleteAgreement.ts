import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAgreement } from '../services/communityService';

type UseDeleteAgreementOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useDeleteAgreement(options?: UseDeleteAgreementOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAgreement,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['agreements'] });
      options?.onSuccess?.();
    },
    onError: options?.onError,
  });
}
