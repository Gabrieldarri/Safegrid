import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateAgreement } from '../services/communityService';

type UseUpdateAgreementOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useUpdateAgreement(options?: UseUpdateAgreementOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAgreement,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['agreements'] });
      options?.onSuccess?.();
    },
    onError: options?.onError,
  });
}
